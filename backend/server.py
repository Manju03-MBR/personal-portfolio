from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import httpx
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")


# ---------- Models ----------
class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    subject: str
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class ContactCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    subject: str = Field(min_length=1, max_length=200)
    message: str = Field(min_length=1, max_length=5000)


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "Manjunatha BR Portfolio API"}


@api_router.post("/contact", response_model=ContactMessage)
async def create_contact(payload: ContactCreate):
    obj = ContactMessage(**payload.model_dump())
    doc = obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.contact_messages.insert_one(doc)
    return obj


@api_router.get("/contact", response_model=List[ContactMessage])
async def list_contacts():
    items = await db.contact_messages.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    for c in items:
        if isinstance(c.get('created_at'), str):
            c['created_at'] = datetime.fromisoformat(c['created_at'])
    return items


@api_router.get("/github/repos")
async def github_repos(username: str = "Manju03-MBR"):
    """Proxy to GitHub public API, returns lightly shaped repo data."""
    url = f"https://api.github.com/users/{username}/repos"
    params = {"per_page": 100, "sort": "updated"}
    try:
        async with httpx.AsyncClient(timeout=15.0) as http:
            r = await http.get(url, params=params, headers={"Accept": "application/vnd.github+json"})
        if r.status_code == 404:
            raise HTTPException(status_code=404, detail="GitHub user not found")
        r.raise_for_status()
        data = r.json()
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"GitHub fetch failed: {e}")
        raise HTTPException(status_code=502, detail="Failed to fetch GitHub repos")

    shaped = []
    for repo in data:
        if repo.get("fork"):
            continue
        shaped.append({
            "id": repo.get("id"),
            "name": repo.get("name"),
            "full_name": repo.get("full_name"),
            "description": repo.get("description"),
            "html_url": repo.get("html_url"),
            "homepage": repo.get("homepage"),
            "language": repo.get("language"),
            "topics": repo.get("topics", []),
            "stargazers_count": repo.get("stargazers_count", 0),
            "forks_count": repo.get("forks_count", 0),
            "updated_at": repo.get("updated_at"),
            "pushed_at": repo.get("pushed_at"),
        })
    return {"username": username, "count": len(shaped), "repos": shaped}


@api_router.get("/github/stats")
async def github_stats(username: str = "Manju03-MBR"):
    """Aggregate stats: total repos, stars, languages."""
    try:
        async with httpx.AsyncClient(timeout=15.0) as http:
            user_resp = await http.get(f"https://api.github.com/users/{username}")
            repos_resp = await http.get(
                f"https://api.github.com/users/{username}/repos",
                params={"per_page": 100},
                headers={"Accept": "application/vnd.github+json"},
            )
        user = user_resp.json() if user_resp.status_code == 200 else {}
        repos = repos_resp.json() if repos_resp.status_code == 200 else []
    except Exception as e:
        logger.error(f"GitHub stats failed: {e}")
        raise HTTPException(status_code=502, detail="Failed to fetch GitHub stats")

    own_repos = [r for r in repos if not r.get("fork")]
    languages = {}
    stars = 0
    for r in own_repos:
        if r.get("language"):
            languages[r["language"]] = languages.get(r["language"], 0) + 1
        stars += r.get("stargazers_count", 0)
    return {
        "username": username,
        "public_repos": user.get("public_repos", len(own_repos)),
        "followers": user.get("followers", 0),
        "following": user.get("following", 0),
        "own_repos": len(own_repos),
        "total_stars": stars,
        "languages": languages,
        "avatar_url": user.get("avatar_url"),
        "bio": user.get("bio"),
        "html_url": user.get("html_url"),
    }


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

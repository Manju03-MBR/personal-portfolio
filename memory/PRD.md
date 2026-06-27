# Manjunatha BR — Portfolio Website (PRD)

## Original Problem Statement
Professional, modern portfolio for Manjunatha BR (4th-year CSE student, aspiring Full Stack Developer). Sections: Home, About, Education, Skills, Services, Projects (live GitHub), Internship Objective, Contact, Footer. Recruiter-ready, responsive, animated, dark/light toggle.

## User Choices
- Profile photo: placeholder (GitHub avatar) — user will provide later
- Resume PDF: placeholder button — user will provide later
- GitHub projects: live fetch via backend proxy from `Manju03-MBR`
- Contact form: MongoDB storage only (no email sending — Resend skipped)
- Design direction: let design agent pick distinctive aesthetic

## Architecture
- **Backend**: FastAPI + MongoDB. Endpoints: `/api/`, `/api/contact` (POST/GET), `/api/github/repos`, `/api/github/stats`. Uses `httpx` for GitHub public API.
- **Frontend**: React + Tailwind + Framer Motion. Single page (`/`) with anchored sections.
- **Theme**: Organic Earthy — Terracotta `#D95D39` + Moss `#4A5D4E` on warm off-white `#F5F4F0`. Dark variant included. Fonts: Outfit (headings), IBM Plex Sans (body), IBM Plex Mono (overlines/tags).
- **Animations**: Framer Motion scroll-reveals, animated skill bars, count-up stats, marquee tech stack.

## Implemented (2026-12)
- Sticky glass navbar with active-section tracking + dark/light toggle
- Asymmetric hero with arch-masked profile, 3 CTAs, status badge, marquee tech strip
- About: editorial intro + bento stats grid pulling live GitHub stats
- Education: timeline with gradient connector
- Skills: animated horizontal progress bars + expertise tag chips
- Services: 6-cell editorial grid (no heavy shadows)
- Projects: live GitHub repo cards with category classifier + filter chips (All/Front-End/Back-End/Full Stack/Others)
- Internship CTA banner with terracotta gradient
- Contact: 4 info cards + form with sonner toasts (success/error)
- Footer with social icons + back-to-top
- Responsive (mobile menu, breakpoint-aware grids)
- Paper-texture overlay for editorial feel

## Personas
- Recruiters / hiring managers scanning portfolio for internship fit
- Engineering peers checking GitHub work
- Manjunatha himself maintaining/updating

## Backlog (P1/P2)
- P1: Upload real resume PDF and wire `hero-download-resume` to it
- P1: Replace placeholder avatar with a real professional photo
- P1: Enable email delivery (Resend) for contact form
- P2: Add a /admin route with login to view contact_messages
- P2: Add OG image + meta tags for social sharing previews
- P2: Add page transitions if adding more routes
- P2: Add analytics (Plausible/Umami)

## Next Action Items
- Provide profile photo + resume PDF to host on the site
- Decide whether to add Resend integration for live email delivery

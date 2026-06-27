export const profile = {
  name: "Manjunatha BR",
  shortName: "Manjunatha",
  role: "Full Stack Developer",
  tagline: "Full Stack Developer | Computer Science Engineering Student | Building Responsive and Scalable Digital Solutions",
  location: "Bangalore, India",
  email: "mbr10881@gmail.com",
  github: "Manju03-MBR",
  githubUrl: "https://github.com/Manju03-MBR",
  linkedin: "Manjunath BR",
  linkedinUrl: "https://www.linkedin.com/in/manjunath-br/",
  avatar: "https://customer-assets.emergentagent.com/job_cse-portfolio-48/artifacts/2n3o3845_WhatsApp%20Image%202026-06-27%20at%2011.07.37%20PM.jpeg",
  resumeUrl: "https://customer-assets.emergentagent.com/job_cse-portfolio-48/artifacts/hbqvpqjv_MBR%20CV.pdf",
  status: "Seeking Internship Opportunities",
};

export const skills = [
  { name: "Programming & Problem Solving", level: 80 },
  { name: "Front-End Development", level: 85 },
  { name: "Back-End Development", level: 75 },
  { name: "Database Management", level: 72 },
  { name: "API Integration", level: 78 },
  { name: "Version Control", level: 82 },
  { name: "Responsive Web Design", level: 88 },
  { name: "Debugging & Testing", level: 70 },
  { name: "Team Collaboration", level: 85 },
  { name: "Communication Skills", level: 80 },
];

export const expertise = [
  "Full Stack Web Development",
  "Web Application Development",
  "User Interface Development",
  "Server-Side Development",
  "Database Design & Management",
  "Software Development & Integration",
  "Scalable Digital Solutions",
];

export const techStack = [
  "HTML", "CSS", "JavaScript", "React", "Tailwind",
  "Node.js", "Express", "Python", "FastAPI",
  "MongoDB", "MySQL", "Git", "GitHub", "REST APIs",
];

export const services = [
  { title: "Full Stack Web Development", body: "End-to-end web applications using modern front-end and back-end technologies." },
  { title: "Responsive Website Development", body: "Mobile-first, optimized interfaces that look sharp on every device." },
  { title: "API Integration", body: "Wire up external services and build clean REST endpoints between systems." },
  { title: "Database Design & Management", body: "Schema design and efficient data flows for scalable products." },
  { title: "Web Application Development", body: "Scalable, user-focused apps with thoughtful interaction patterns." },
  { title: "UI Development", body: "Clean, interactive interfaces with attention to typography and motion." },
];

export const education = [
  {
    year: "2022 — Present",
    degree: "Bachelor of Engineering",
    branch: "Computer Science Engineering",
    status: "Currently in Fourth Year",
    detail: "Building a strong foundation in software engineering, data structures, web technologies, and modern development workflows.",
  },
];

export const filters = ["All", "Front-End", "Back-End", "Full Stack", "Others"];

export function classifyRepo(repo) {
  const lang = (repo.language || "").toLowerCase();
  const topics = (repo.topics || []).map((t) => t.toLowerCase());
  const name = (repo.name || "").toLowerCase();
  const all = `${lang} ${topics.join(" ")} ${name}`;

  const front = ["react", "vue", "angular", "html", "css", "javascript", "typescript", "frontend", "ui"];
  const back = ["node", "express", "python", "django", "flask", "fastapi", "java", "spring", "php", "backend", "api", "server"];
  const fullstack = ["full-stack", "fullstack", "mern", "mean", "next", "nuxt"];

  if (fullstack.some((k) => all.includes(k))) return "Full Stack";
  const isFront = front.some((k) => all.includes(k));
  const isBack = back.some((k) => all.includes(k));
  if (isFront && isBack) return "Full Stack";
  if (isFront) return "Front-End";
  if (isBack) return "Back-End";
  return "Others";
}

import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer data-testid="footer" className="border-t border-soft py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <div className="font-semibold text-lg tracking-tight">Manjunatha<span className="brand-text">.</span></div>
            <p className="font-mono-x text-xs uppercase tracking-widest text-secondary-x mt-2">© 2026 Manjunatha BR | Full Stack Developer</p>
          </div>

          <div className="flex items-center gap-3">
            <a href={profile.githubUrl} target="_blank" rel="noreferrer" data-testid="footer-github" aria-label="GitHub" className="w-10 h-10 grid place-items-center border border-soft hover:bg-[var(--brand)] hover:text-white hover:border-[var(--brand)] transition-all">
              <Github size={16} />
            </a>
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" data-testid="footer-linkedin" aria-label="LinkedIn" className="w-10 h-10 grid place-items-center border border-soft hover:bg-[var(--brand)] hover:text-white hover:border-[var(--brand)] transition-all">
              <Linkedin size={16} />
            </a>
            <a href={`mailto:${profile.email}`} data-testid="footer-email" aria-label="Email" className="w-10 h-10 grid place-items-center border border-soft hover:bg-[var(--brand)] hover:text-white hover:border-[var(--brand)] transition-all">
              <Mail size={16} />
            </a>
            <a href="#home" data-testid="footer-top" aria-label="Back to top" className="w-10 h-10 grid place-items-center border border-soft hover:bg-[var(--brand)] hover:text-white hover:border-[var(--brand)] transition-all">
              <ArrowUp size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "@/lib/theme";

const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      const sections = nav.map((n) => n.href.slice(1));
      const y = window.scrollY + 120;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= y) {
          setActive(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      data-testid="navbar"
      className="glass-nav fixed top-0 inset-x-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex items-center justify-between">
        <a
          href="#home"
          data-testid="navbar-brand"
          className="flex items-center gap-2 group"
        >
          <span className="w-8 h-8 grid place-items-center brand-text border border-current font-mono-x text-sm font-semibold">
            M
          </span>
          <span className="font-semibold tracking-tight text-base">
            Manjunatha<span className="brand-text">.</span>
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-1">
          {nav.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                data-testid={`nav-link-${n.label.toLowerCase()}`}
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  active === n.href.slice(1)
                    ? "brand-text"
                    : "text-secondary-x hover:text-[var(--text-primary)]"
                }`}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            data-testid="theme-toggle"
            aria-label="Toggle theme"
            className="w-9 h-9 grid place-items-center border border-soft hover:brand-text hover:border-current transition-all"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a
            href="#contact"
            data-testid="navbar-hire-cta"
            className="hidden md:inline-flex btn-primary !py-2 !px-4 text-sm"
          >
            Hire me
          </a>
          <button
            onClick={() => setOpen(!open)}
            data-testid="mobile-menu-toggle"
            aria-label="Menu"
            className="lg:hidden w-9 h-9 grid place-items-center border border-soft"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {open && (
        <div data-testid="mobile-menu" className="lg:hidden border-t border-soft">
          <ul className="px-6 py-4 flex flex-col gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={() => setOpen(false)}
                  data-testid={`mobile-nav-${n.label.toLowerCase()}`}
                  className="block py-2 text-sm font-medium"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}

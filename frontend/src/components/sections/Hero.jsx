import { motion } from "framer-motion";
import { ArrowUpRight, Download, MapPin, Sparkles } from "lucide-react";
import { profile, techStack } from "@/lib/data";

export default function Hero() {
  return (
    <section id="home" data-testid="hero-section" className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-10 items-center">
        {/* Left text column */}
        <div className="lg:col-span-7 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-6"
          >
            <span className="section-overline">— Portfolio / 2026</span>
            <span className="w-10 h-px bg-current opacity-30" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] font-bold leading-[0.95] tracking-tight"
          >
            Hi, I'm{" "}
            <span className="brand-text">Manjunatha BR</span>
            <br />
            <span className="text-secondary-x font-light italic" style={{ fontFamily: "'Outfit', serif" }}>
              an aspiring full stack
            </span>{" "}
            developer.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-base sm:text-lg text-secondary-x max-w-xl leading-relaxed"
          >
            Computer Science Engineering student passionate about building responsive,
            efficient web applications. I work across front-end and back-end stacks,
            solve problems, and turn ideas into clean, scalable digital solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a href="#projects" data-testid="hero-view-projects" className="btn-primary">
              View Projects <ArrowUpRight size={16} />
            </a>
            <a href="#contact" data-testid="hero-contact-me" className="btn-secondary">
              Contact Me
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              download="Manjunatha-BR-Resume.pdf"
              data-testid="hero-download-resume"
              className="btn-secondary"
            >
              <Download size={16} /> Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-mono-x uppercase tracking-wider text-secondary-x"
          >
            <span className="flex items-center gap-2"><MapPin size={14} className="brand-text" /> {profile.location}</span>
            <span className="flex items-center gap-2"><Sparkles size={14} className="brand-text" /> {profile.status}</span>
          </motion.div>
        </div>

        {/* Right image column */}
        <div className="lg:col-span-5 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative mx-auto max-w-md"
          >
            {/* Decorative arch behind */}
            <div className="absolute -inset-4 -z-10">
              <div className="arch-mask w-full h-full" style={{ background: "linear-gradient(180deg, var(--brand) 0%, transparent 70%)", opacity: 0.18 }} />
            </div>

            <div className="arch-mask aspect-[3/4] surface-bg border border-soft relative overflow-hidden">
              <img
                src={profile.avatar}
                alt="Manjunatha BR"
                data-testid="hero-profile-image"
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Floating badge */}
              <div className="absolute bottom-4 left-4 right-4 surface-bg border border-soft px-4 py-3 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-mono-x uppercase tracking-widest text-secondary-x">Available</div>
                  <div className="text-sm font-semibold">For Internships</div>
                </div>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
            </div>

            {/* floating tag */}
            <div className="absolute -top-4 -right-2 surface-bg border border-soft px-3 py-2 hidden md:block">
              <div className="text-[10px] font-mono-x uppercase tracking-widest text-secondary-x">Year</div>
              <div className="text-sm font-semibold brand-text">4th / 4 BE</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Marquee tech stack */}
      <div className="mt-20 border-y border-soft py-5 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap" data-testid="hero-marquee">
          {[...techStack, ...techStack, ...techStack].map((t, i) => (
            <span key={i} className="font-mono-x text-sm uppercase tracking-wider px-6 text-secondary-x">
              <span className="brand-text mr-2">◆</span>{t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

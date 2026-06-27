import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Code2, Cpu, Github, Sparkles } from "lucide-react";
import { profile } from "@/lib/data";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function CountUp({ to, suffix = "" }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf;
    const start = performance.now();
    const dur = 1200;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / dur);
      setV(Math.floor(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return <span>{v}{suffix}</span>;
}

export default function About() {
  const [stats, setStats] = useState({ own_repos: 0, total_stars: 0, languages: {} });

  useEffect(() => {
    axios.get(`${API}/github/stats`).then((r) => setStats(r.data)).catch(() => {});
  }, []);

  const technologiesLearned = Math.max(Object.keys(stats.languages || {}).length, 8);

  return (
    <section id="about" data-testid="about-section" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid lg:grid-cols-12 gap-8 mb-14"
        >
          <div className="lg:col-span-5">
            <div className="section-overline mb-3">— 01 / About Me</div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.02]">
              Designing systems,<br />
              <span className="brand-text italic font-light">not just screens.</span>
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-base sm:text-lg text-secondary-x leading-relaxed">
              Computer Science Engineering student currently pursuing a Bachelor of Engineering degree
              with strong interest in Full Stack Web Development. Skilled in developing responsive
              and efficient web applications while working with front-end and back-end technologies.
              Passionate about implementing practical solutions, continuously learning emerging
              technologies, and improving technical capabilities according to industry standards.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="tag-chip border-current brand-text">● Fresher</span>
              <span className="tag-chip border-current brand-text">● {profile.status}</span>
            </div>
          </div>
        </motion.div>

        {/* Bento stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.05 }}
            data-testid="stat-projects"
            className="card-flat p-6 lg:row-span-2 flex flex-col justify-between min-h-[180px]"
          >
            <Code2 className="brand-text" size={28} />
            <div>
              <div className="text-5xl lg:text-6xl font-bold tracking-tight"><CountUp to={stats.own_repos || 10} suffix="+" /></div>
              <div className="font-mono-x text-xs uppercase tracking-widest text-secondary-x mt-2">Projects Built</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            data-testid="stat-tech"
            className="card-flat p-6"
          >
            <Cpu className="brand-text mb-3" size={22} />
            <div className="text-3xl font-bold"><CountUp to={technologiesLearned} suffix="+" /></div>
            <div className="font-mono-x text-xs uppercase tracking-widest text-secondary-x mt-1">Technologies</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }}
            data-testid="stat-github"
            className="card-flat p-6"
          >
            <Github className="brand-text mb-3" size={22} />
            <div className="text-3xl font-bold"><CountUp to={stats.public_repos || stats.own_repos || 12} /></div>
            <div className="font-mono-x text-xs uppercase tracking-widest text-secondary-x mt-1">Public Repos</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
            data-testid="stat-journey"
            className="card-flat p-6 col-span-2 lg:col-span-2"
          >
            <Sparkles className="brand-text mb-3" size={22} />
            <div className="text-xl font-semibold leading-snug">Learning journey: <span className="brand-text">Day-by-day shipping</span> </div>
            <div className="font-mono-x text-xs uppercase tracking-widest text-secondary-x mt-2">From classroom theory to real-world deployments.</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { skills, expertise } from "@/lib/data";

function Bar({ s, idx }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <div ref={ref} data-testid={`skill-${idx}`} className="py-4 border-b border-soft last:border-b-0">
      <div className="flex items-baseline justify-between mb-2">
        <div className="text-base font-medium">{s.name}</div>
        <div className="font-mono-x text-xs text-secondary-x">{s.level}%</div>
      </div>
      <div className="h-[3px] bg-[color:var(--border-c)] overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${s.level}%` } : { width: 0 }}
          transition={{ duration: 1.1, ease: "easeOut", delay: idx * 0.05 }}
          className="h-full bg-[var(--brand)]"
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" data-testid="skills-section" className="py-24 lg:py-32 border-t border-soft surface-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div>
            <div className="section-overline mb-3">— 03 / Skills</div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              The <span className="italic font-light brand-text">toolkit</span> I work with.
            </h2>
          </div>
          <p className="text-secondary-x max-w-md leading-relaxed">
            A mix of technical know-how, problem-solving instincts, and communication — sharpened across coursework and side projects.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-x-12">
          <div>
            {skills.slice(0, 5).map((s, i) => (<Bar key={s.name} s={s} idx={i} />))}
          </div>
          <div>
            {skills.slice(5).map((s, i) => (<Bar key={s.name} s={s} idx={i + 5} />))}
          </div>
        </div>

        <div className="mt-16">
          <div className="font-mono-x text-xs uppercase tracking-widest text-secondary-x mb-4">Areas of expertise</div>
          <div className="flex flex-wrap gap-2">
            {expertise.map((x) => (
              <span key={x} data-testid={`expertise-${x.toLowerCase().replace(/\s+/g, "-")}`} className="tag-chip">{x}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

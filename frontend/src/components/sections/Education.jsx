import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" data-testid="education-section" className="py-24 lg:py-32 border-t border-soft">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="section-overline mb-3">— 02 / Education</div>
            <h2 className="text-4xl sm:text-5xl font-bold leading-tight">
              Academic <span className="italic font-light brand-text">timeline.</span>
            </h2>
            <p className="mt-4 text-secondary-x leading-relaxed max-w-sm">
              Currently progressing through an engineering curriculum with hands-on focus on web technologies and software engineering.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-[color:var(--border-c)]" aria-hidden />
              {education.map((e, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  data-testid={`education-item-${idx}`}
                  className="relative pl-14 pb-10 last:pb-0"
                >
                  <div className="absolute left-0 top-0 w-8 h-8 grid place-items-center bg-[var(--brand)] text-white">
                    <GraduationCap size={16} />
                  </div>
                  <div className="card-flat p-6 lg:p-8">
                    <div className="font-mono-x text-xs uppercase tracking-widest brand-text">{e.year}</div>
                    <h3 className="text-2xl font-bold mt-2">{e.degree}</h3>
                    <div className="text-base text-secondary-x mt-1">{e.branch}</div>
                    <div className="mt-3 inline-flex items-center gap-2 tag-chip">{e.status}</div>
                    <p className="mt-4 text-sm text-secondary-x leading-relaxed">{e.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

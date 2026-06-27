import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Internship() {
  return (
    <section id="internship" data-testid="internship-section" className="py-24 lg:py-32 border-t border-soft">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative border border-soft p-8 lg:p-16 overflow-hidden"
          style={{ background: "linear-gradient(135deg, var(--brand) 0%, #B8482A 100%)" }}
        >
          {/* Decorative circles */}
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/10" />
          <div className="absolute -bottom-32 -left-20 w-72 h-72 rounded-full bg-black/10" />

          <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center text-white">
            <div className="lg:col-span-8">
              <div className="font-mono-x text-xs uppercase tracking-[0.2em] opacity-80 mb-4">— 06 / Open to opportunities</div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Seeking <span className="italic font-light">Internship</span> Opportunities.
              </h2>
              <p className="mt-5 text-base sm:text-lg opacity-90 max-w-xl leading-relaxed">
                Actively looking for internship opportunities to apply technical skills, gain
                industry exposure, and contribute to real-world software development projects
                while enhancing practical knowledge.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href="#contact"
                data-testid="internship-connect-cta"
                className="inline-flex items-center gap-2 bg-white text-[var(--brand)] px-7 py-4 font-semibold hover:bg-black hover:text-white transition-all group"
              >
                Let's Connect
                <ArrowUpRight size={18} className="group-hover:rotate-45 transition-transform" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

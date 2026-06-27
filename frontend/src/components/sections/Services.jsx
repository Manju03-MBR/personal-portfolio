import { motion } from "framer-motion";
import { Layers, Smartphone, Plug, Database, AppWindow, Palette } from "lucide-react";
import { services } from "@/lib/data";

const icons = [Layers, Smartphone, Plug, Database, AppWindow, Palette];

export default function Services() {
  return (
    <section id="services" data-testid="services-section" className="py-24 lg:py-32 border-t border-soft">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-8 mb-14">
          <div className="lg:col-span-5">
            <div className="section-overline mb-3">— 04 / Services</div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              What I <span className="italic font-light brand-text">can build</span> for your team.
            </h2>
          </div>
          <p className="lg:col-span-7 text-secondary-x leading-relaxed lg:pt-4">
            From a single landing page to a complete end-to-end web app — here are the things I focus on every week.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 border border-soft surface-bg">
          {services.map((svc, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                data-testid={`service-${i}`}
                className="p-7 lg:p-9 border-r border-b border-soft last:border-r-0 group hover:bg-[color:var(--bg)] transition-colors relative"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 grid place-items-center border border-current brand-text group-hover:bg-[var(--brand)] group-hover:text-white transition-all">
                    <Icon size={22} />
                  </div>
                  <span className="font-mono-x text-xs text-secondary-x">0{i + 1}</span>
                </div>
                <h3 className="text-xl font-semibold leading-tight">{svc.title}</h3>
                <p className="mt-3 text-sm text-secondary-x leading-relaxed">{svc.body}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

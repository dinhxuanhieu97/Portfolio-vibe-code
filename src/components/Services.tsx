import React from "react";
import { motion } from "motion/react";
import { portfolioData } from "../data/portfolio";
import { Globe, Layout, Code, Layers } from "lucide-react";

const icons = [Globe, Layout, Code, Layers];

export default function Services() {
  const { services } = portfolioData;

  return (
    <section id="services" className="py-12 md:py-16 lg:py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 md:mb-16">
          <span className="section-label">{services.label}</span>
          <h2 className="text-3xl md:text-5xl font-bold font-heading">{services.title}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.items.map((service, index) => {
            const Icon = icons[index % icons.length];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -6, scale: 1.02 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="glass-card group relative p-8 rounded-3xl border border-slate-200/90 dark:border-white/10 hover:border-primary/50 dark:hover:border-primary/50 transition-all duration-300 shadow-sm hover:shadow-2xl hover:shadow-primary/15 dark:hover:shadow-primary/25 bg-white/70 dark:bg-white/[0.03] hover:bg-white/95 dark:hover:bg-white/[0.07] backdrop-blur-xl hover:backdrop-blur-2xl overflow-hidden"
              >
                {/* Subtle glass gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-3xl" />
                
                {/* Diagonal glass light streak on hover */}
                <div className="absolute -inset-full top-0 bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent -rotate-45 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-out pointer-events-none" />

                <div className="flex items-center gap-4 mb-4 relative z-10">
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/30 transition-all duration-300 shrink-0">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold font-heading leading-snug group-hover:text-primary transition-colors duration-200">
                    {service.title}
                  </h3>
                </div>
                <p className="text-text-muted leading-relaxed text-sm relative z-10 text-pretty">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

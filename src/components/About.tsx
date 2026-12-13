import React from "react";
import { motion } from "motion/react";
import { portfolioData } from "../data/portfolio";

export default function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-12 md:py-16 lg:py-24 px-6 relative bg-surface/10 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-square max-w-md mx-auto lg:max-w-none rounded-3xl overflow-hidden glass-panel border-white/10 relative group">
            <img
              src="/avatar.webp"
              alt="Dinh Hieu"
              loading="lazy"
              decoding="async"
              width={600}
              height={756}
              className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 blur-3xl -z-10"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">{about.label}</span>
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6 md:mb-8">{about.title}</h2>
          
          <div className="space-y-4 md:space-y-6 text-text-muted leading-relaxed text-base md:text-lg text-pretty">
            {about.paragraphs.map((p, index) => (
              <p key={index}>{p}</p>
            ))}
          </div>

          <div className="flex justify-center lg:justify-start">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="mt-6 md:mt-10 px-8 py-4 bg-slate-100/90 dark:bg-white/5 border border-slate-300 dark:border-white/10 text-slate-800 dark:text-text rounded-full font-bold hover:bg-primary/10 dark:hover:bg-white/10 hover:text-primary dark:hover:text-primary hover:border-primary/40 dark:hover:border-primary/40 transition-all cursor-pointer shadow-sm"
            >
              {about.button}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

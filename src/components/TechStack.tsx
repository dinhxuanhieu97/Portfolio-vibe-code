import React from "react";
import { motion } from "motion/react";
import { portfolioData } from "../data/portfolio";
import { 
  Cpu, 
  Sparkles, 
  Code2, 
  ShoppingBag, 
  Database, 
  Cloud, 
  Wrench, 
  Layers, 
  Users 
} from "lucide-react";

export default function TechStack() {
  const { techStack } = portfolioData;

  const getCategoryIcon = (name: string) => {
    const norm = name.toLowerCase();
    if (norm.includes("ai") || norm.includes("artificial") || norm.includes("trí tuệ nhân tạo")) return <Sparkles size={24} />;
    if (norm.includes("language") || norm.includes("framework") || norm.includes("ngôn ngữ") || norm.includes("giao diện")) return <Code2 size={24} />;
    if (norm.includes("cms") || norm.includes("commerce") || norm.includes("shop") || norm.includes("thương mại")) return <ShoppingBag size={24} />;
    if (norm.includes("database") || norm.includes("api") || norm.includes("dữ liệu")) return <Database size={24} />;
    if (norm.includes("cloud") || norm.includes("devops") || norm.includes("đám mây")) return <Cloud size={24} />;
    if (norm.includes("tool") || norm.includes("bundle") || norm.includes("công cụ")) return <Wrench size={24} />;
    if (norm.includes("competency") || norm.includes("core") || norm.includes("chuyên môn") || norm.includes("cốt lõi")) return <Layers size={24} />;
    if (norm.includes("soft") || norm.includes("skill") || norm.includes("mềm")) return <Users size={24} />;
    return <Cpu size={24} />;
  };

  return (
    <section id="tech-stack" className="py-12 md:py-16 lg:py-24 px-6 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 md:mb-16">
          <span className="section-label">{techStack.label}</span>
          <h2 className="text-3xl md:text-5xl font-bold font-heading">{techStack.title}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {techStack.categories.map((cat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="glass-panel p-8 hover:bg-white/5 transition-colors group relative flex flex-col h-full rounded-3xl border border-slate-200/80 dark:border-white/10"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:scale-110 transition-transform">
                  {getCategoryIcon(cat.name)}
                </div>
                <h3 className="text-xl font-bold font-heading">{cat.name}</h3>
              </div>
              <p className="text-text-muted leading-relaxed font-medium text-sm">
                {cat.tools}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

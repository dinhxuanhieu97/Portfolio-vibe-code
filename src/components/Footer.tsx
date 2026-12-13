import React from "react";
import { portfolioData } from "../data/portfolio";

export default function Footer() {
  const { footer } = portfolioData;

  return (
    <footer className="py-12 px-6 border-t border-white/5 bg-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
        <div className="flex flex-col items-center md:items-start gap-3">
          <a
            href="#home"
            className="flex items-center gap-2.5 text-lg font-bold tracking-tighter hover:opacity-85 transition-opacity group"
          >
            <img
              src="/logo-dinh-hieu.webp"
              alt="Dinh Hieu Logo"
              width={28}
              height={28}
              loading="lazy"
              decoding="async"
              className="w-7 h-7 object-contain rounded-lg group-hover:scale-105 transition-transform duration-300"
            />
            <span className="gradient-text font-bold">
              Dinh Hieu<span className="text-primary">.</span>
            </span>
          </a>
          <p className="text-text-muted text-sm">{footer.text}</p>
        </div>

        <div className="flex items-center gap-8">
          {portfolioData.navbar.slice(0, 4).map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-2 text-xs font-mono uppercase tracking-widest text-text-muted hover:text-primary transition-colors"
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

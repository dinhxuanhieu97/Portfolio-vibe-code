import React from "react";
import { motion } from "motion/react";
import { Github, Linkedin, Phone } from "lucide-react";
import { portfolioData } from "../data/portfolio";
import ContactForm from "./ContactForm";

export default function Contact() {
  const { contact } = portfolioData;

  const icons = {
    "Contact Me": Phone,
    "View GitHub": Github,
    "Connect on LinkedIn": Linkedin,
  };

  return (
    <section id="contact" className="py-24 px-6 relative bg-surface/10 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
      
      <div className="max-w-4xl mx-auto text-center">
        <span className="section-label">{contact.label}</span>
        <h2 className="text-4xl md:text-6xl font-bold mb-8 font-heading">{contact.title}</h2>
        <p className="text-xl text-text-muted mb-12 max-w-2xl mx-auto leading-relaxed">
          {contact.mainText}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
          <ContactForm />
          
          <div className="flex flex-col justify-center gap-6">
            <h3 className="text-2xl font-bold">Other ways to connect</h3>
            <div className="flex flex-wrap gap-4">
              {contact.links.map((link, index) => {
                if (link.type === "primary" || link.type === "icon") {
                  const Icon = icons[link.name as keyof typeof icons] || Phone;
                  
                  return (
                    <motion.a
                      key={index}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={link.href}
                      className={link.type === "primary" ? "btn-primary w-full sm:w-auto" : "w-14 h-14 rounded-full glass-panel border-white/10 flex items-center justify-center text-text-muted hover:text-primary hover:border-primary/30 transition-all shadow-xl"}
                      target={link.type === "icon" ? "_blank" : undefined}
                      rel={link.type === "icon" ? "noreferrer" : undefined}
                    >
                      <Icon size={link.type === "primary" ? 20 : 24} className={link.type === "primary" ? "mr-2" : ""} /> {link.type === "primary" ? link.name : ""}
                    </motion.a>
                  );
                }
                return null;
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

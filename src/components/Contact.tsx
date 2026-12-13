import React from "react";
import { motion } from "motion/react";
import { Github, Linkedin, Phone, Mail, Send, MessagesSquare, ArrowRight, ExternalLink } from "lucide-react";
import { portfolioData } from "../data/portfolio";
import ContactForm from "./ContactForm";

export default function Contact() {
  const { contact } = portfolioData;

  const linkMapping: Record<string, {
    icon: any;
    title: string;
    desc: string;
    colorClass: string;
    iconBg: string;
    actionText: string;
  }> = {
    "Direct Call": {
      icon: Phone,
      title: "Direct Phone",
      desc: "0345 995 727",
      colorClass: "hover:text-primary hover:border-primary/40 hover:shadow-primary/5",
      iconBg: "bg-primary/10 text-primary border border-primary/20",
      actionText: "Call Now"
    },
    "Email Me": {
      icon: Mail,
      title: "Email Address",
      desc: "dxhieu97@gmail.com",
      colorClass: "hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-500/40 hover:shadow-rose-500/5",
      iconBg: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20",
      actionText: "Send Mail"
    },
    "Zalo Chat": {
      icon: Send,
      title: "Zalo Message",
      desc: "0345 995 727",
      colorClass: "hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/40 hover:shadow-blue-500/5",
      iconBg: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20",
      actionText: "Open Zalo"
    },
    "WhatsApp": {
      icon: MessagesSquare,
      title: "WhatsApp",
      desc: "+84 345 995 727",
      colorClass: "hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-500/40 hover:shadow-emerald-500/5",
      iconBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20",
      actionText: "Chat Now"
    },
    "GitHub Profile": {
      icon: Github,
      title: "GitHub Profile",
      desc: "dinhxuanhieu97",
      colorClass: "hover:text-primary dark:hover:text-white hover:border-primary/40 dark:hover:border-white/40 hover:shadow-primary/10 dark:hover:shadow-white/5",
      iconBg: "bg-slate-900/10 dark:bg-white/10 text-slate-800 dark:text-white border border-slate-300 dark:border-white/20",
      actionText: "View Code"
    },
    "LinkedIn": {
      icon: Linkedin,
      title: "LinkedIn",
      desc: "hieudinh-dev",
      colorClass: "hover:text-sky-600 dark:hover:text-sky-400 hover:border-sky-500/40 hover:shadow-sky-500/5",
      iconBg: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20",
      actionText: "Connect"
    }
  };

  const directLinks = contact.links.filter(
    (l) => l.name === "Direct Call" || l.name === "Email Me"
  );
  
  const socialLinks = contact.links.filter(
    (l) => l.name !== "Direct Call" && l.name !== "Email Me"
  );

  return (
    <section id="contact" className="py-12 md:py-16 lg:py-24 px-6 relative bg-surface/10 overflow-hidden">
      {/* Decorative top border line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
      
      {/* Ambient background glows */}
      <div className="hidden md:block absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="hidden md:block absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-10 md:mb-16">
          <span className="section-label">{contact.label}</span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 font-heading tracking-tight">
            {contact.title}
          </h2>
          <p className="text-base md:text-xl text-text-muted max-w-2xl mx-auto leading-relaxed">
            {contact.mainText}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Form */}
          <div className="lg:col-span-7 glass-panel border border-white/10 p-6 md:p-8 rounded-3xl shadow-2xl bg-surface/20 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-xl md:text-2xl font-bold mb-2">Send a Message</h3>
              <p className="text-sm text-text-muted mb-6">
                Fill out the form below and I'll get back to you within 24 hours.
              </p>
              <ContactForm />
            </div>
          </div>

          {/* Right Column: Other channels */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            {/* Direct Contact Cards */}
            <div className="flex flex-col gap-4">
              <h3 className="text-xs font-mono text-text-muted/60 uppercase tracking-widest font-semibold px-1">
                Direct Contact Channels
              </h3>
              <div className="flex flex-col gap-4">
                {directLinks.map((link, index) => {
                  const config = linkMapping[link.name];
                  if (!config) return null;
                  const Icon = config.icon;
                  return (
                    <motion.a
                      key={index}
                      href={link.href}
                      target={link.name === "Email Me" ? undefined : "_blank"}
                      rel={link.name === "Email Me" ? undefined : "noreferrer"}
                      whileHover={{ y: -3, scale: 1.01 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className={`group flex items-center gap-4 p-4 rounded-2xl glass-panel border border-slate-200/80 dark:border-white/5 hover:bg-slate-100/50 dark:hover:bg-white/[0.01] transition-all shadow-md ${config.colorClass}`}
                    >
                      <div className={`p-3 rounded-xl transition-all group-hover:scale-110 ${config.iconBg}`}>
                        <Icon size={20} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[10px] font-mono text-text-muted uppercase tracking-wider mb-0.5">
                          {config.title}
                        </div>
                        <div className="text-base font-semibold truncate text-text group-hover:text-current transition-colors">
                          {config.desc}
                        </div>
                      </div>
                      <div className="text-xs font-mono text-text-muted group-hover:text-current transition-colors flex items-center gap-1">
                        {config.actionText}
                        <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </div>

            {/* Social & Messaging Grid */}
            <div className="flex flex-col gap-4">
              <h3 className="text-xs font-mono text-text-muted/60 uppercase tracking-widest font-semibold px-1">
                Social & Messaging
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((link, index) => {
                  const config = linkMapping[link.name];
                  if (!config) return null;
                  const Icon = config.icon;
                  return (
                    <motion.a
                      key={index}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      whileHover={{ y: -3, scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className={`group flex flex-col justify-between p-4 rounded-2xl glass-panel border border-slate-200/80 dark:border-white/5 hover:bg-slate-100/50 dark:hover:bg-white/[0.01] transition-all shadow-md min-h-[116px] ${config.colorClass}`}
                    >
                      <div className="flex items-center justify-between">
                        <div className={`p-2.5 rounded-xl transition-all group-hover:scale-110 ${config.iconBg}`}>
                          <Icon size={18} />
                        </div>
                        <ExternalLink size={12} className="text-text-muted/40 group-hover:text-current transition-colors" />
                      </div>
                      <div className="mt-3">
                        <div className="text-[10px] font-mono text-text-muted uppercase tracking-wider mb-0.5">
                          {config.title}
                        </div>
                        <div className="text-sm font-semibold truncate text-text group-hover:text-current transition-colors">
                          {config.desc}
                        </div>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

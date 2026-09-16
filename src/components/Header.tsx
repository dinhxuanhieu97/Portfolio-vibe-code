import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Sun, Moon, Github, Linkedin, Mail, Send, MessagesSquare } from "lucide-react";
import { portfolioData } from "../data/portfolio";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    let prevScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 50);

      // Always show near the top
      if (currentScrollY < 60) {
        setIsVisible(true);
      } else if (currentScrollY > prevScrollY && currentScrollY - prevScrollY > 8) {
        // Scrolling DOWN -> Hide header to expand viewing area
        setIsVisible(false);
      } else if (prevScrollY - currentScrollY > 8) {
        // Scrolling UP -> Reveal header
        setIsVisible(true);
      }

      prevScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{
        y: !isVisible && !isMobileMenuOpen ? -110 : 0,
        opacity: !isVisible && !isMobileMenuOpen ? 0 : 1,
      }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed left-0 right-0 z-[100] transition-[top] duration-300 flex justify-center ${
        isScrolled ? "top-4" : "top-0"
      }`}
    >
      <div
        className={`flex items-center justify-between transition-all duration-300 ${
          isScrolled
            ? "glass-panel rounded-full px-6 md:px-6 lg:px-10 py-3 md:py-4 border border-white/10 shadow-lg w-[90%] max-w-5xl"
            : "w-full max-w-7xl px-6 md:px-6 lg:px-12 h-20 bg-transparent"
        }`}
      >
        <a
          href="#home"
          className="flex items-center text-lg md:text-sm lg:text-xl font-bold tracking-tighter z-50 group hover:opacity-85 transition-opacity whitespace-nowrap md:pr-4 lg:pr-0"
        >
          <img
            src="/logo-dinh-hieu.webp"
            alt="Dinh Hieu Logo"
            width={32}
            height={32}
            className="w-7 h-7 md:w-6 md:h-6 lg:w-8 lg:h-8 object-contain rounded-lg group-hover:scale-105 transition-transform duration-300"
          />
          <span className="gradient-text font-bold">
            Dinh Hieu<span className="text-primary">.</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-3 lg:gap-8 text-xs lg:text-sm font-mono text-text-muted">
          {portfolioData.navbar.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-primary transition-colors text-xs uppercase tracking-widest"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop Social & Theme */}
        <div className="hidden md:flex items-center gap-2 lg:gap-5 text-text-muted md:pl-3 md:ml-2 lg:pl-0 lg:ml-0 md:border-l md:border-white/10 lg:border-0">
          <button
            onClick={toggleTheme}
            className="hover:text-primary transition-all p-1.5 lg:p-2 rounded-full hover:bg-white/5"
            aria-label="Toggle light/dark theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <div className="w-[1px] h-4 bg-white/10 mx-1 hidden lg:block" />
          <a
            href="https://github.com/dinhxuanhieu97"
            target="_blank"
            rel="noreferrer"
            className="hover:text-primary transition-colors hidden lg:block"
            title="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/hieudinh-dev"
            target="_blank"
            rel="noreferrer"
            className="hover:text-primary transition-colors hidden lg:block"
            title="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="mailto:dxhieu97@gmail.com"
            className="hover:text-primary transition-colors hidden lg:block"
            title="Send Email"
          >
            <Mail size={18} />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center gap-2 z-[60]">
          {!isMobileMenuOpen && (
            <>
              <button
                onClick={toggleTheme}
                className="text-text-muted hover:text-primary transition-all p-2 rounded-full hover:bg-white/5"
                aria-label="Toggle light/dark theme"
              >
                {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button
                className="relative text-text-muted hover:text-primary transition-all p-2 rounded-full hover:bg-white/5"
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Open navigation menu"
              >
                <Menu size={24} />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110] md:hidden"
            />
            
            {/* Menu Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 w-[80%] max-w-[340px] bg-surface/95 backdrop-blur-md border-l border-white/5 shadow-2xl z-[120] md:hidden flex flex-col pt-6"
            >
              {/* Header inside Menu Drawer */}
              <div className="flex items-center justify-between px-6 pb-6 border-b border-white/5 mb-4">
                <a
                  href="#home"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center text-lg font-bold tracking-tighter hover:opacity-85 transition-opacity whitespace-nowrap group"
                >
                  <img
                    src="/logo-dinh-hieu.webp"
                    alt="Dinh Hieu Logo"
                    width={28}
                    height={28}
                    className="w-7 h-7 object-contain rounded-lg group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="gradient-text font-bold">
                    Dinh Hieu<span className="text-primary">.</span>
                  </span>
                </a>
                <div className="flex items-center gap-1">
                  <button
                    onClick={toggleTheme}
                    className="text-text-muted hover:text-primary transition-all p-2 rounded-full hover:bg-white/5"
                    aria-label="Toggle light/dark theme"
                  >
                    {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
                  </button>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-text-muted hover:text-primary transition-all p-2 rounded-full hover:bg-white/5"
                    aria-label="Close menu"
                  >
                    <X size={24} />
                  </button>
                </div>
              </div>

              <div className="flex flex-col px-8 py-4 gap-6 h-full overflow-y-auto">
                <nav className="flex flex-col gap-6 text-sm font-mono text-text-muted">
                  {portfolioData.navbar.map((link, index) => (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + index * 0.05 }}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="hover:text-primary transition-colors uppercase tracking-widest"
                    >
                      {link.name}
                    </motion.a>
                  ))}
                </nav>

                <div className="h-[1px] bg-white/5 w-full my-4"></div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-wrap gap-6 text-text-muted mt-auto pb-8"
                >
                  <a href="https://github.com/dinhxuanhieu97" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors" title="GitHub">
                    <Github size={24} />
                  </a>
                  <a href="https://www.linkedin.com/in/hieudinh-dev" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors" title="LinkedIn">
                    <Linkedin size={24} />
                  </a>
                  <a href="https://zalo.me/0345995727" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors" title="Chat on Zalo">
                    <Send size={24} />
                  </a>
                  <a href="https://wa.me/84345995727" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors" title="Chat on WhatsApp">
                    <MessagesSquare size={24} />
                  </a>
                  <a href="mailto:dxhieu97@gmail.com" className="hover:text-primary transition-colors" title="Send Email">
                    <Mail size={24} />
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

import React, { useState } from "react";
import { motion } from "motion/react";
import { Send, CheckCircle2, AlertTriangle } from "lucide-react";

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  delay: number;
  duration: number;
  shape: "circle" | "square" | "triangle";
  rotation: number;
  drift: number;
}

const CONFETTI_COLORS = [
  "#10b981", // Emerald
  "#34d399", // Mint
  "#3b82f6", // Blue
  "#06b6d4", // Cyan
  "#fbbf24", // Gold
  "#f472b6", // Rose
  "#a78bfa", // Purple
];

const CONFETTI_SHAPES: Array<"circle" | "square" | "triangle"> = ["circle", "square", "triangle"];

function createConfetti(): ConfettiPiece[] {
  return Array.from({ length: 65 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * -30 - 10,
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    size: Math.random() * 8 + 6,
    delay: Math.random() * 0.4,
    duration: Math.random() * 2.2 + 1.8,
    shape: CONFETTI_SHAPES[Math.floor(Math.random() * CONFETTI_SHAPES.length)],
    rotation: Math.random() * 360,
    drift: Math.random() * 40 - 20,
  }));
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 110,
      damping: 15,
    },
  },
};

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [confetti, setConfetti] = useState(() => createConfetti());
  const [formKey, setFormKey] = useState(0);

  const handleReset = () => {
    setPhone("");
    setPhoneError("");
    setErrorMessage("");
    setConfetti(createConfetti());
    setFormKey(prev => prev + 1);
    setStatus("idle");
  };

  const formatVNPhone = (value: string): string => {
    if (!value) return "";
    
    const hasPlus = value.startsWith("+");
    const digits = value.replace(/\D/g, "");
    
    // Prefix +84
    if (hasPlus && digits.startsWith("84")) {
      const rest = digits.slice(2);
      if (rest.length === 0) return "+84";
      if (rest.length <= 3) return `+84 ${rest}`;
      if (rest.length <= 6) return `+84 ${rest.slice(0, 3)} ${rest.slice(3)}`;
      return `+84 ${rest.slice(0, 3)} ${rest.slice(3, 6)} ${rest.slice(6, 10)}`;
    }
    
    // Prefix 84 without plus
    if (digits.startsWith("84") && !hasPlus) {
      const rest = digits.slice(2);
      if (rest.length === 0) return "84";
      if (rest.length <= 3) return `84 ${rest}`;
      if (rest.length <= 6) return `84 ${rest.slice(0, 3)} ${rest.slice(3)}`;
      return `84 ${rest.slice(0, 3)} ${rest.slice(3, 6)} ${rest.slice(6, 10)}`;
    }
    
    // Local 0x prefix
    if (digits.startsWith("0")) {
      if (digits.length <= 3) return digits;
      if (digits.length <= 6) return `${digits.slice(0, 3)} ${digits.slice(3)}`;
      return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6, 10)}`;
    }
    
    // Fallback digit formatting
    if (digits.length <= 3) return hasPlus ? `+${digits}` : digits;
    if (digits.length <= 6) return (hasPlus ? `+` : "") + `${digits.slice(0, 3)} ${digits.slice(3)}`;
    return (hasPlus ? `+` : "") + `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6, 10)}`;
  };

  const validateVNPhonePrefix = (digits: string): boolean => {
    if (!/^\d*$/.test(digits)) return false;
    if (digits.length === 0) return true;
    
    let mobileIndicatorIndex = 0;
    if (digits.startsWith("84")) {
      mobileIndicatorIndex = 2;
    } else if (digits.startsWith("0")) {
      mobileIndicatorIndex = 1;
    } else {
      if (digits.length >= 3) return false;
      return true;
    }
    
    if (digits.length > mobileIndicatorIndex) {
      const nextChar = digits[mobileIndicatorIndex];
      if (!["3", "5", "7", "8", "9"].includes(nextChar)) {
        return false;
      }
    }
    
    const maxLength = digits.startsWith("84") ? 11 : 10;
    if (digits.length > maxLength) {
      return false;
    }
    
    return true;
  };

  const validateVNPhone = (value: string): boolean => {
    if (!value) return true; // Optional field
    const cleanPhone = value.replace(/[\s.-]/g, "");
    const vnPhoneRegex = /^(0|\+84|84)?(3|5|7|8|9)([0-9]{8})$/;
    return vnPhoneRegex.test(cleanPhone);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value;
    const formatted = formatVNPhone(rawVal);
    setPhone(formatted);
    
    const cleanDigits = formatted.replace(/\D/g, "");
    
    if (cleanDigits) {
      if (!validateVNPhonePrefix(cleanDigits)) {
        setPhoneError("Invalid phone number format (e.g., 0901234567, +84 399...)");
      } else {
        const isLongEnough = cleanDigits.startsWith("84") ? cleanDigits.length === 11 : cleanDigits.length === 10;
        if (isLongEnough) {
          if (!validateVNPhone(formatted)) {
            setPhoneError("Please enter a valid phone number");
          } else {
            setPhoneError("");
          }
        } else {
          setPhoneError("");
        }
      }
    } else {
      setPhoneError("");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");

    if (phone && !validateVNPhone(phone)) {
      setPhoneError("Please enter a valid phone number before submitting.");
      return;
    }

    setStatus("sending");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMessage(result.error || "Unable to send message. Please try again later.");
      }
    } catch (error) {
      setStatus("error");
      setErrorMessage("Server connection error. Please try again later.");
    }
  };

  if (status === "success") {
    return (
      <div className="relative p-8 rounded-2xl glass-panel border-white/10 text-center space-y-4 overflow-hidden min-h-[280px] flex flex-col justify-center items-center">
        {/* Dynamic Confetti Particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
          {confetti.map((c) => {
            let borderRadius = "0px";
            if (c.shape === "circle") borderRadius = "50%";
            
            return (
              <motion.div
                key={c.id}
                initial={{ 
                  x: `${c.x}%`, 
                  y: `${c.y}%`, 
                  rotate: c.rotation,
                  opacity: 1,
                  scale: 0.6
                }}
                animate={{ 
                  y: "115%", 
                  x: `${c.x + c.drift}%`,
                  rotate: c.rotation + 360,
                  opacity: [1, 1, 0.7, 0],
                  scale: [0.6, 1, 1, 0.4]
                }}
                transition={{
                  duration: c.duration,
                  delay: c.delay,
                  ease: "easeOut",
                }}
                className="absolute"
                style={{
                  width: c.size,
                  height: c.shape === "triangle" ? 0 : c.size,
                  backgroundColor: c.shape !== "triangle" ? c.color : undefined,
                  borderRadius,
                  ...(c.shape === "triangle" ? {
                    width: 0,
                    height: 0,
                    borderLeft: `${c.size / 2}px solid transparent`,
                    borderRight: `${c.size / 2}px solid transparent`,
                    borderBottom: `${c.size}px solid ${c.color}`,
                  } : {})
                }}
              />
            );
          })}
        </div>

        <div className="flex justify-center relative z-10">
          <CheckCircle2 size={48} className="text-primary animate-bounce mb-2" />
        </div>
        <h3 className="text-2xl font-bold mb-2 gradient-text font-sans relative z-10">Message Sent!</h3>
        <p className="text-text-muted leading-relaxed max-w-sm relative z-10">
          Thank you! Your message has been received. I will get back to you as soon as possible.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleReset}
          className="relative z-10 px-6 py-3 bg-primary text-white hover:bg-primary/90 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 mt-4 cursor-pointer shadow-lg shadow-primary/20"
        >
          Send Another Message
        </motion.button>
      </div>
    );
  }

  return (
    <motion.form
      key={formKey}
      onSubmit={handleSubmit}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="py-8 md:p-8 rounded-2xl glass-panel border-0 md:border border-slate-200/80 dark:border-white/10 shadow-xl shadow-slate-200/40 dark:shadow-none text-left space-y-6"
    >
      <motion.div variants={itemVariants}>
        <label className="block text-sm font-medium text-slate-700 dark:text-text-muted mb-2">Full Name *</label>
        <input 
          name="name" 
          required 
          autoComplete="name"
          placeholder="Your full name"
          onInvalid={(e) => (e.target as HTMLInputElement).setCustomValidity("Please enter your name.")}
          onInput={(e) => (e.target as HTMLInputElement).setCustomValidity("")}
          className="w-full px-4 py-3.5 md:py-3 min-h-[48px] rounded-lg bg-white/70 dark:bg-bg/50 border border-slate-300 dark:border-white/10 hover:border-slate-400 dark:hover:border-white/25 focus:border-primary dark:focus:border-primary focus:ring-4 focus:ring-primary/10 dark:focus:ring-primary/20 focus:bg-white dark:focus:bg-bg/80 outline-none transition-all duration-200 shadow-sm focus:shadow-md focus:shadow-primary/5 text-text placeholder:text-text-muted/60 dark:placeholder:text-text-muted/30" 
        />
      </motion.div>
      <motion.div variants={itemVariants}>
        <label className="block text-sm font-medium text-slate-700 dark:text-text-muted mb-2">Email Address *</label>
        <input 
          name="email" 
          type="email" 
          required 
          autoComplete="email"
          placeholder="you@example.com"
          onInvalid={(e) => {
            const target = e.target as HTMLInputElement;
            if (target.validity.valueMissing) {
              target.setCustomValidity("Please enter your email address.");
            } else if (target.validity.typeMismatch) {
              target.setCustomValidity("Please enter a valid email address.");
            }
          }}
          onInput={(e) => (e.target as HTMLInputElement).setCustomValidity("")}
          className="w-full px-4 py-3.5 md:py-3 min-h-[48px] rounded-lg bg-white/70 dark:bg-bg/50 border border-slate-300 dark:border-white/10 hover:border-slate-400 dark:hover:border-white/25 focus:border-primary dark:focus:border-primary focus:ring-4 focus:ring-primary/10 dark:focus:ring-primary/20 focus:bg-white dark:focus:bg-bg/80 outline-none transition-all duration-200 shadow-sm focus:shadow-md focus:shadow-primary/5 text-text placeholder:text-text-muted/60 dark:placeholder:text-text-muted/30" 
        />
      </motion.div>
      <motion.div variants={itemVariants}>
        <label className="block text-sm font-medium text-slate-700 dark:text-text-muted mb-2">
          Phone Number <span className="text-xs text-text-muted/60 dark:text-text-muted/50">(Optional)</span>
        </label>
        <input 
          name="phone" 
          type="tel" 
          autoComplete="tel"
          value={phone}
          onChange={handlePhoneChange}
          placeholder="Your phone number"
          className={`w-full px-4 py-3.5 md:py-3 min-h-[48px] rounded-lg bg-white/70 dark:bg-bg/50 border outline-none transition-all duration-200 shadow-sm focus:shadow-md focus:shadow-primary/5 text-text placeholder:text-text-muted/60 dark:placeholder:text-text-muted/30 ${
            phoneError 
              ? "border-red-500 focus:border-red-500 focus:ring-4 focus:ring-red-500/10" 
              : "border-slate-300 dark:border-white/10 hover:border-slate-400 dark:hover:border-white/25 focus:border-primary dark:focus:border-primary focus:ring-4 focus:ring-primary/10 dark:focus:ring-primary/20 focus:bg-white dark:focus:bg-bg/80"
          }`} 
        />
        {phoneError && (
          <p className="text-red-500 dark:text-red-400 text-xs mt-2 flex items-center gap-1 font-medium">
            <AlertTriangle size={12} /> {phoneError}
          </p>
        )}
      </motion.div>
      <motion.div variants={itemVariants}>
        <label className="block text-sm font-medium text-slate-700 dark:text-text-muted mb-2">Your Message *</label>
        <textarea 
          name="message" 
          required 
          rows={4} 
          placeholder="Tell me about your project or inquiry..."
          onInvalid={(e) => (e.target as HTMLTextAreaElement).setCustomValidity("Please enter your message.")}
          onInput={(e) => (e.target as HTMLTextAreaElement).setCustomValidity("")}
          className="w-full px-4 py-3.5 md:py-3 min-h-[48px] rounded-lg bg-white/70 dark:bg-bg/50 border border-slate-300 dark:border-white/10 hover:border-slate-400 dark:hover:border-white/25 focus:border-primary dark:focus:border-primary focus:ring-4 focus:ring-primary/10 dark:focus:ring-primary/20 focus:bg-white dark:focus:bg-bg/80 outline-none transition-all duration-200 shadow-sm focus:shadow-md focus:shadow-primary/5 text-text placeholder:text-text-muted/60 dark:placeholder:text-text-muted/30 resize-y" 
        />
      </motion.div>
      <motion.div variants={itemVariants}>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          disabled={status === "sending" || !!phoneError}
          type="submit"
          className="w-full py-4 bg-primary text-white rounded-lg font-bold hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 transition-all disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
        >
          {status === "sending" ? "Sending..." : <>Send Message <Send size={18} /></>}
        </motion.button>
      </motion.div>
      
      {status === "error" && (
        <motion.div variants={itemVariants} className="p-4 bg-red-950/20 border border-red-500/20 rounded-lg text-red-400 text-sm flex gap-2 items-start">
          <AlertTriangle size={16} className="shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold mb-0.5">Error Sending Message</p>
            <p className="opacity-90">{errorMessage}</p>
          </div>
        </motion.div>
      )}
    </motion.form>
  );
}

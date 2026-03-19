import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";
import profileImg from "@/assets/profile.jpeg";

const roles = ["Data Science Enthusiast", "Problem Solver"];

const HeroSection = ({ setActiveSection }: { setActiveSection: (s: string) => void }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [quoteText, setQuoteText] = useState("");
  const fullQuote = "Engineering: Where logic meets imagination.";

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting) {
      if (text.length < current.length) {
        timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), 80);
      } else {
        timeout = setTimeout(() => setDeleting(true), 2000);
      }
    } else {
      if (text.length > 0) {
        timeout = setTimeout(() => setText(text.slice(0, -1)), 40);
      } else {
        setDeleting(false);
        setRoleIndex((i) => (i + 1) % roles.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, roleIndex]);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    if (quoteText.length < fullQuote.length) {
      timeout = setTimeout(() => {
        setQuoteText(fullQuote.slice(0, quoteText.length + 1));
      }, 50);
    } else {
      // Once full quote is typed, wait a few seconds and then reset to start over
      timeout = setTimeout(() => {
        setQuoteText("");
      }, 3000);
    }
    return () => clearTimeout(timeout);
  }, [quoteText]);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 gradient-bg" />
      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center py-20">
        {/* Left-side High-Impact Engineering Quote (Desktop Only) */}
        <div className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 w-72 z-20">
          <motion.div
            initial={{ x: -150, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 1, type: "spring" }}
            className="group relative p-8 rounded-[32px] glass border border-primary/20 bg-primary/5 hover:bg-primary/10 transition-all duration-500 shadow-[0_0_30px_rgba(var(--primary),0.1)] hover:shadow-primary/30 cursor-default overflow-hidden"
          >
            {/* Animated Glow Spot */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 blur-[50px] rounded-full group-hover:bg-primary/40 transition-colors" />
            
            <div className="relative z-10">
              <span className="text-[10px] uppercase tracking-[0.3em] font-black text-primary/80 mb-3 block italic">
                The Philosophy
              </span>
              <p className="text-xl font-black text-red-500 leading-tight tracking-tight italic min-h-[4.5em]">
                "{quoteText}
                <span className="animate-pulse text-red-500">|</span>"
              </p>
            </div>

            {/* Subtle Gradient Line */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-30 group-hover:opacity-100 transition-opacity" />
          </motion.div>
        </div>

        {/* Right-side Walking Robot Dog (Desktop Only) */}
        <div className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 w-[320px] z-20 pointer-events-none overflow-hidden h-[400px] flex items-center justify-center">
          <motion.div
            initial={{ x: 150, opacity: 0 }}
            animate={{ 
              x: [-50, 50, -50], // Narrower walking range far on the right
              opacity: 1,
              scaleX: [1, 1, -1, -1, 1], // Flipping direction
            }}
            transition={{ 
              x: { repeat: Infinity, duration: 12, ease: "linear" },
              opacity: { delay: 1, duration: 1 },
              scaleX: { repeat: Infinity, duration: 12, times: [0, 0.45, 0.5, 0.95, 1] }
            }}
            className="relative flex flex-col items-center"
          >
            {/* Robot Image with sophisticated gait animation */}
            <motion.div
              animate={{ 
                y: [0, -8, 0, -8, 0], // Bobbing up and down
                rotate: [-2, 2, -2, 2, -2] // Tilted gait
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
            >
              <img 
                src="/hero_dog.gif" 
                alt="Walking Robot" 
                className="w-52 h-auto drop-shadow-[0_12px_35px_rgba(0,0,0,0.6)] z-10 rounded-2xl grayscale-[0.2] contrast-125 border border-white/10"
              />
            </motion.div>
            
            {/* Realistic Pulse Shadow */}
            <motion.div 
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="w-32 h-3 bg-black/50 blur-2xl rounded-[100%] absolute -bottom-3 scale-x-150" 
            />

            {/* Status Indicator */}
            <div className="absolute -top-16 left-1/2 -translate-x-1/2 whitespace-nowrap">
              <span className="text-[10px] uppercase tracking-widest font-black text-primary bg-black/60 px-4 py-2 rounded-full backdrop-blur-xl border border-primary/30 flex items-center gap-2 shadow-2xl">
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                System Status: Active
              </span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, type: "spring" }}
          className="mb-8"
        >
          <div className="w-40 h-40 md:w-52 md:h-52 rounded-full overflow-hidden border-4 border-primary/50 shadow-lg shadow-primary/20 mx-auto">
            <img src={profileImg} alt="Kaushal Kishor" className="w-full h-full object-cover" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-4"
        >
          Kaushal Kishor
        </motion.h1>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-lg md:text-xl text-primary-foreground/70 mb-6 max-w-2xl"
        >
          Computer Science Engineering Student | Data Science Enthusiast
        </motion.p>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-2xl md:text-3xl font-semibold text-primary-foreground mb-6 h-10"
        >
          <span className="gradient-text">{text}</span>
          <span className="animate-pulse text-primary">|</span>
        </motion.div>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-primary-foreground/60 mb-10 text-lg italic"
        >
          "Passionate about building intelligent solutions using code and data."
        </motion.p>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <button
            onClick={() => setActiveSection("Projects")}
            className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            <ArrowDown className="w-4 h-4" /> View Projects
          </button>
          <a
            href="/resume.pdf"
            download
            className="px-6 py-3 rounded-lg border border-primary-foreground/30 text-primary-foreground font-medium hover:bg-primary-foreground/10 transition-colors flex items-center gap-2"
          >
            <Download className="w-4 h-4" /> Download Resume
          </a>
          <button
            onClick={() => setActiveSection("Contact")}
            className="px-6 py-3 rounded-lg border border-primary-foreground/30 text-primary-foreground font-medium hover:bg-primary-foreground/10 transition-colors flex items-center gap-2"
          >
            <Mail className="w-4 h-4" /> Contact Me
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;

import { useEffect, useRef, useState } from 'react';

import { motion, AnimatePresence } from 'framer-motion';
import { MagneticButton } from '../components/MagneticButton';
import resumeUrl from '../assets/Bala_Subrahmanyam_Resume.pdf';

const subtitles = [
  "I don't just write code. I craft digital experiences.",
  "Turning ambitious ideas into scalable realities.",
  "Engineering products people remember.",
  "From architecture to animation—every detail matters.",
  "Building software that feels as good as it performs.",
  "Code with purpose. Design with precision.",
  "Where engineering meets craftsmanship.",
  "Thoughtfully designed. Relentlessly optimized.",
  "Creating products users never want to leave.",
  "Software engineered to make complexity disappear."
];

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [subtitleIndex, setSubtitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSubtitleIndex((prev) => (prev + 1) % subtitles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const name = "Bala Subrahmanyam.";
  const nameLetters = name.split("");

  return (
    <section 
      id="home"
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col items-center justify-center pt-12 pb-24 overflow-hidden bg-transparent"
    >
      {/* Navigation - Dynamic Island Style */}
      <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50">
        <motion.ul 
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
          className="flex items-center gap-6 md:gap-10 text-sm font-medium text-[var(--text-secondary)] glass-panel px-8 py-4 rounded-full shadow-2xl border border-[var(--glass-border)]"
        >
          <li onClick={() => scrollTo('#home')} className="hover:text-[var(--text-primary)] cursor-pointer transition-colors relative group">
            Home
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[var(--text-primary)] transition-all group-hover:w-full"></span>
          </li>
          <li onClick={() => scrollTo('#resume')} className="hover:text-[var(--text-primary)] cursor-pointer transition-colors relative group">
            Resume
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[var(--text-primary)] transition-all group-hover:w-full"></span>
          </li>
          <li onClick={() => scrollTo('#skills')} className="hover:text-[var(--text-primary)] cursor-pointer transition-colors relative group">
            Skills
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[var(--text-primary)] transition-all group-hover:w-full"></span>
          </li>
          <li onClick={() => scrollTo('#portfolio')} className="hover:text-[var(--text-primary)] cursor-pointer transition-colors relative group">
            Portfolio
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[var(--text-primary)] transition-all group-hover:w-full"></span>
          </li>
          <li onClick={() => scrollTo('#contact')} className="hover:text-[var(--text-primary)] cursor-pointer transition-colors relative group">
            Contact
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[var(--text-primary)] transition-all group-hover:w-full"></span>
          </li>
        </motion.ul>
      </nav>

      {/* Main Content */}
      <div className="z-10 flex flex-col items-center mt-20 text-center px-4">
        
        {/* Profile Image */}
        <motion.div 
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, type: "spring", bounce: 0.5 }}
          className="w-32 h-32 rounded-full overflow-hidden mb-12 border border-[var(--glass-border)] shadow-2xl relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-[var(--accent)] to-transparent opacity-20 group-hover:opacity-40 transition-opacity mix-blend-overlay z-10" />
          <img 
            src="/profile.jpg" 
            alt="Bala Subrahmanyam" 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=Bala+S&background=random';
            }}
          />
        </motion.div>

        {/* Split Text Reveal Name */}
        <h1 className="text-4xl md:text-6xl lg:text-8xl font-extrabold tracking-tighter mb-4 flex flex-wrap justify-center py-2">
          {nameLetters.map((char, index) => (
            <motion.span
              key={index}
              initial={{ y: 100, opacity: 0, rotate: 10 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.1, 
                type: "spring", 
                damping: 12 
              }}
              className="inline-block bg-clip-text text-transparent bg-gradient-to-b from-[var(--text-primary)] via-[var(--text-primary)] to-[var(--text-secondary)]"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </h1>

        {/* Rotator */}
        <div className="h-12 overflow-hidden flex items-center justify-center mb-8">
          <AnimatePresence mode="wait">
            <motion.p
              key={subtitleIndex}
              initial={{ y: 40, opacity: 0, filter: 'blur(10px)' }}
              animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
              exit={{ y: -40, opacity: 0, filter: 'blur(10px)' }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="text-xl md:text-3xl text-[var(--text-secondary)] font-medium tracking-wide"
            >
              {subtitles[subtitleIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="max-w-2xl text-[var(--text-secondary)] mb-12 text-lg leading-relaxed"
        >
          I am a top-tier Software Engineer specializing in production-grade AI applications, premium web experiences, and highly scalable backend architectures.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="flex gap-6 items-center"
        >
          <MagneticButton className="px-8 py-4 rounded-full bg-[var(--text-primary)] text-[var(--bg)] font-bold text-sm hover:scale-105 transition-transform shadow-[0_0_40px_var(--accent-glow)]">
            View Projects
          </MagneticButton>
          <a href={resumeUrl} download="Bala_Subrahmanyam_Resume.pdf" className="z-10">
            <MagneticButton className="px-8 py-4 rounded-full border border-[var(--border)] glass-panel text-[var(--text-primary)] font-bold text-sm hover:bg-[var(--glass-bg)] transition-colors">
              Download Resume
            </MagneticButton>
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="relative mt-16 flex flex-col items-center gap-2 text-[var(--text-secondary)]"
      >
        <span className="text-xs uppercase tracking-widest font-semibold">Scroll to explore</span>
        <div className="w-px h-12 bg-gradient-to-b from-[var(--text-secondary)] to-transparent relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="w-full h-1/2 bg-[var(--text-primary)] absolute top-0"
          />
        </div>
      </motion.div>
    </section>
  );
}

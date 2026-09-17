import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import cvUrl from '../assets/Bala_Subrahmanyam_CV.pdf';

export function Recruiter() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="resume" className="py-32 w-full bg-transparent border-b border-[var(--glass-border)]">
      <div className="max-w-4xl mx-auto px-6 text-center" ref={ref}>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-bold tracking-tight mb-8"
        >
          Why <span className="text-[var(--text-secondary)]">Hire Me?</span>
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-lg md:text-2xl text-[var(--text-secondary)] font-medium leading-relaxed"
        >
          <p className="mb-6">
            I don't just write code—I engineer end-to-end products. From designing scalable database architectures to crafting pixel-perfect, 60fps frontend animations, I bridge the gap between technical complexity and premium user experience.
          </p>
          <p>
            Currently seeking full-time opportunities and open to relocating.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="mt-12 flex flex-col sm:flex-row justify-center gap-4"
        >
          <a href={cvUrl} download="Bala_Subrahmanyam_CV.pdf" className="px-8 py-4 rounded-full bg-[var(--text-primary)] text-[var(--bg)] font-medium text-lg hover:scale-105 transition-transform duration-300 inline-flex items-center justify-center gap-2">
            Download CV
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

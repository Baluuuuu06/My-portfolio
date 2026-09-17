import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const text1 = "Titanium-grade code. So strong. So light. So Pro.";
  const words1 = text1.split(" ");
  
  const text2 = "Every line of code is meticulously forged for peak efficiency and seamless user experiences.";
  const words2 = text2.split(" ");

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.04, delayChildren: 0.2 },
    },
  };

  const child: any = {
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { type: "spring", damping: 20, stiffness: 100 },
    },
    hidden: {
      opacity: 0,
      y: 20,
      filter: "blur(10px)",
    },
  };

  return (
    <section id="about" className="py-40 w-full bg-transparent border-b border-[var(--glass-border)]">
      <div className="max-w-5xl mx-auto px-6 text-center" ref={ref}>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-[var(--text-secondary)] font-semibold tracking-widest text-sm uppercase mb-12"
        >
          Philosophy
        </motion.p>

        <div className="flex flex-col items-center justify-center">
          <motion.h2
            variants={container}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.2] max-w-4xl"
          >
            {words1.map((word, idx) => (
              <motion.span variants={child} key={idx} className="inline-block mr-[0.25em]">{word}</motion.span>
            ))}
            <br/><br/>
            <span className="text-[var(--text-secondary)]">
              {words2.map((word, idx) => (
                <motion.span variants={child} key={idx} className="inline-block mr-[0.25em]">{word}</motion.span>
              ))}
            </span>
          </motion.h2>
        </div>
      </div>
    </section>
  );
}

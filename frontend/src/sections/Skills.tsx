import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { SpotlightCard } from '../components/SpotlightCard';

const skillCategories = [
  {
    title: "Frontend Engineering",
    description: "Building pixel-perfect, hyper-responsive user interfaces with modern web technologies.",
    skills: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite"],
    className: "md:col-span-2 md:row-span-1"
  },
  {
    title: "Backend & Systems",
    description: "Architecting scalable and secure server-side applications and APIs.",
    skills: ["Python", "Flask", "Node.js", "Express", "RESTful APIs"],
    className: "md:col-span-1 md:row-span-2"
  },
  {
    title: "Databases",
    description: "Designing optimized schemas and managing data flow.",
    skills: ["MongoDB", "SQL", "PostgreSQL", "Redis"],
    className: "md:col-span-1 md:row-span-1"
  },
  {
    title: "DevOps & Tools",
    description: "Streamlining deployment and maintaining code quality.",
    skills: ["Git", "GitHub", "Docker", "Vercel"],
    className: "md:col-span-1 md:row-span-1"
  }
];

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-32 w-full bg-transparent border-b border-[var(--glass-border)] relative overflow-hidden flex flex-col items-center justify-center">
      <div className="text-center mb-20 z-10" ref={ref}>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-[var(--text-secondary)] font-semibold tracking-widest text-sm uppercase mb-4"
        >
          Technical Arsenal
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
        >
          Core <span className="text-[var(--text-secondary)]">Capabilities</span>
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 max-w-6xl mx-auto px-6 z-10 w-full">
        {skillCategories.map((category, index) => (
          <SpotlightCard
            key={category.title}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 + (index * 0.1), ease: "easeOut" }}
            className={`p-10 rounded-[2rem] glass-panel shadow-sm hover:shadow-xl transition-all duration-500 group flex flex-col justify-between ${category.className}`}
          >
            <div>
              <h3 className="text-2xl font-bold mb-3 text-[var(--text-primary)] group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">{category.title}</h3>
              <p className="text-[var(--text-secondary)] leading-relaxed text-sm mb-8">
                {category.description}
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span 
                  key={skill} 
                  className="px-4 py-2 rounded-full text-xs font-semibold bg-[var(--bg)] border border-[var(--border)] text-[var(--text-primary)] shadow-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MagneticButton } from '../components/MagneticButton';

const projects = [
  {
    title: 'SkillAura',
    subtitle: 'AI Powered Learning Platform',
    description: 'A revolutionary SaaS platform utilizing advanced LLMs to generate personalized learning roadmaps, recommend resources, and track progress dynamically.',
    tech: ['React', 'Flask', 'MongoDB', 'Vercel'],
    color: '#1d1d1f', // Dark Gray
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop',
    demoLink: 'https://skill-aura-frontend.vercel.app/'
  },
  {
    title: 'Fake Account Detection',
    subtitle: 'Machine Learning Dashboard',
    description: 'An interactive analytics dashboard built with Python and Flask. Uses Random Forest classifiers to detect anomalies and fake profiles across social graphs with 98% accuracy.',
    tech: ['Python', 'Machine Learning', 'Flask', 'Analytics'],
    color: '#86868b', // Light Gray
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
    demoLink: 'https://fake-account-detection-brown.vercel.app/'
  }
];

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="portfolio" className="py-32 w-full bg-transparent border-b border-[var(--glass-border)]">
      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-6xl font-bold tracking-tight"
          >
            The most advanced <span className="text-[var(--text-secondary)]">pro portfolio</span> ever.
          </motion.h2>
        </div>

        <div className="flex flex-col gap-32">
          {projects.map((project, index) => (
            <div key={index} className="flex flex-col md:flex-row items-center gap-12">
              
              {/* Text Content */}
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`w-full md:w-1/2 flex flex-col justify-center ${index % 2 !== 0 ? 'md:order-2' : ''}`}
              >
                <p className="text-[var(--text-secondary)] font-semibold tracking-wider text-sm mb-4 uppercase">{project.subtitle}</p>
                <h3 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-none text-[var(--text-primary)]">
                  {project.title}
                </h3>
                <p className="text-lg text-[var(--text-secondary)] mb-8 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-10">
                  {project.tech.map(t => (
                    <span key={t} className="px-4 py-1 rounded-full text-xs font-medium border border-[var(--glass-border)] glass-panel text-[var(--text-primary)] shadow-sm">
                      {t}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4">
                  <MagneticButton 
                    onClick={() => project.demoLink && window.open(project.demoLink, '_blank')}
                    className="px-6 py-3 rounded-full bg-[var(--text-primary)] text-[var(--bg)] font-medium hover:scale-105 transition-transform z-10"
                  >
                    Live Demo
                  </MagneticButton>
                  <MagneticButton className="px-6 py-3 rounded-full border border-[var(--glass-border)] hover:bg-[var(--glass-bg)] glass-panel transition-colors text-[var(--text-primary)] z-10">
                    Case Study
                  </MagneticButton>
                </div>
              </motion.div>
              
              {/* Mockup Area */}
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                className={`w-full md:w-1/2 flex items-center justify-center ${index % 2 !== 0 ? 'md:order-1' : ''}`}
              >
                <div className="w-full max-w-md aspect-[4/3] rounded-[2rem] relative overflow-hidden shadow-2xl flex flex-col p-4" style={{ backgroundColor: project.color }}>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
                  
                  {/* Browser / Frame UI */}
                  <div className="w-full h-full glass-panel rounded-xl overflow-hidden flex flex-col relative z-10 shadow-inner">
                    <div className="h-8 glass-panel w-full flex items-center px-4 gap-2 border-b border-[var(--glass-border)] opacity-80">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                    </div>
                    {/* Real Image Content */}
                    <div className="flex-1 w-full bg-cover bg-center" style={{ backgroundImage: `url(${project.image})` }} />
                  </div>
                </div>
              </motion.div>
              
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

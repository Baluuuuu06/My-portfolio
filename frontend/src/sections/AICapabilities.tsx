import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { BrainCircuit, Database, Map, Target } from 'lucide-react';
import { SpotlightCard } from '../components/SpotlightCard';

const features = [
  {
    title: 'Prompt Engineering',
    description: 'Designing robust system prompts for deterministic and safe LLM outputs, minimizing hallucinations in production environments.',
    icon: <BrainCircuit size={40} className="text-[var(--text-primary)]" strokeWidth={1.5} />
  },
  {
    title: 'RAG Architecture',
    description: 'Retrieval-Augmented Generation pipelines using vector databases to ground AI responses in private, domain-specific knowledge.',
    icon: <Database size={40} className="text-[var(--text-primary)]" strokeWidth={1.5} />
  },
  {
    title: 'Dynamic Roadmaps',
    description: 'Generating adaptive, personalized learning and project roadmaps using AI models trained on user progression data.',
    icon: <Map size={40} className="text-[var(--text-primary)]" strokeWidth={1.5} />
  },
  {
    title: 'Recommendation Systems',
    description: 'Building collaborative and content-based filtering algorithms to serve highly relevant resources and connections.',
    icon: <Target size={40} className="text-[var(--text-primary)]" strokeWidth={1.5} />
  }
];

export function AICapabilities() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-32 w-full bg-transparent border-b border-[var(--glass-border)]">
      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <div className="text-center mb-20">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-[var(--text-secondary)] font-semibold tracking-widest text-sm uppercase mb-4"
          >
            Intelligent Systems
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-4xl md:text-6xl font-bold tracking-tight leading-tight"
          >
            A monster win for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-800 dark:from-gray-300 dark:to-gray-100">
              machine learning.
            </span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6">
          {features.map((feature, idx) => {
            // Bento Box layout logic
            let spanClass = "col-span-1 row-span-1";
            if (idx === 0) spanClass = "md:col-span-2 md:row-span-1"; // Wide
            else if (idx === 1) spanClass = "md:col-span-1 md:row-span-2"; // Tall
            else if (idx === 2 || idx === 3) spanClass = "md:col-span-1 md:row-span-1"; // Standard

            return (
              <SpotlightCard
                key={idx}
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + (idx * 0.1), ease: "easeOut" }}
                className={`p-10 rounded-[2rem] glass-panel shadow-sm hover:shadow-xl transition-shadow duration-500 flex flex-col justify-between group ${spanClass}`}
              >
                <div className="mb-8 p-4 rounded-2xl bg-[var(--glass-bg)] border border-[var(--glass-border)] inline-block w-fit group-hover:scale-110 transition-transform duration-500">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-semibold mb-4 text-[var(--text-primary)]">{feature.title}</h3>
                  <p className="text-[var(--text-secondary)] leading-relaxed text-lg">
                    {feature.description}
                  </p>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

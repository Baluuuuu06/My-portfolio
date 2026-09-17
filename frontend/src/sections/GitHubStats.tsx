import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export function GitHubStats() {
  const [stats, setStats] = useState<any>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    // In a production environment, this would fetch from a Flask backend API endpoint 
    // to avoid rate limits, but for demonstration we mock the highly-styled bento box.
    setStats({
      followers: 124,
      stars: 45,
      repos: 28,
      contributions: 1042
    });
  }, []);

  return (
    <section className="py-32 w-full bg-[var(--bg)] border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-6xl font-bold tracking-tight leading-tight"
          >
            Open Source <br />
            <span className="text-[var(--text-secondary)]">Contributions</span>
          </motion.h2>
        </div>

        {/* Bento Box Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[200px]">
          
          {/* Main Graph Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-2 md:row-span-2 rounded-3xl bg-[var(--bg-secondary)] border border-[var(--border)] p-8 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-xl font-medium text-[var(--text-primary)] mb-2">Contribution Graph</h3>
              <p className="text-[var(--text-secondary)]">1,042 contributions in the last year</p>
            </div>
            {/* Mock Graph */}
            <div className="w-full flex gap-1 h-32 items-end mt-8">
              {[...Array(40)].map((_, i) => (
                <div 
                  key={i} 
                  className="flex-1 rounded-sm bg-[var(--text-primary)] opacity-[0.15]" 
                  style={{ height: `${Math.max(10, Math.random() * 100)}%` }}
                />
              ))}
            </div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="rounded-3xl bg-[var(--bg-secondary)] border border-[var(--border)] p-8 flex flex-col justify-center items-center text-center"
          >
            <span className="text-5xl font-bold text-[var(--text-primary)] mb-2">{stats?.repos || 0}</span>
            <span className="text-[var(--text-secondary)] font-medium">Repositories</span>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="rounded-3xl bg-[var(--bg-secondary)] border border-[var(--border)] p-8 flex flex-col justify-center items-center text-center"
          >
            <span className="text-5xl font-bold text-[var(--text-primary)] mb-2">{stats?.stars || 0}</span>
            <span className="text-[var(--text-secondary)] font-medium">Total Stars</span>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

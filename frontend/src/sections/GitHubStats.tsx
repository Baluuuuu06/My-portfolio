import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export function GitHubStats() {
  const [stats, setStats] = useState<{ repos: number; followers: number } | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    const controller = new AbortController();
    fetch('https://api.github.com/users/Baluuuuu06', { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('GitHub stats unavailable');
        return response.json();
      })
      .then(data => {
        if (typeof data.public_repos === 'number' && typeof data.followers === 'number') {
          setStats({ repos: data.public_repos, followers: data.followers });
        }
      })
      .catch(() => {});
    return () => controller.abort();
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
              <h3 className="text-xl font-medium text-[var(--text-primary)] mb-2">GitHub Profile</h3>
              <p className="text-[var(--text-secondary)]">Browse public repositories and contribution activity directly on GitHub.</p>
            </div>
            <a href="https://github.com/Baluuuuu06" target="_blank" rel="noopener noreferrer" className="underline text-[var(--text-primary)]">View GitHub profile</a>
          </motion.div>

          {/* Stats Cards */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="rounded-3xl bg-[var(--bg-secondary)] border border-[var(--border)] p-8 flex flex-col justify-center items-center text-center"
          >
            <span className="text-5xl font-bold text-[var(--text-primary)] mb-2">{stats?.repos ?? '—'}</span>
            <span className="text-[var(--text-secondary)] font-medium">Repositories</span>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="rounded-3xl bg-[var(--bg-secondary)] border border-[var(--border)] p-8 flex flex-col justify-center items-center text-center"
          >
            <span className="text-5xl font-bold text-[var(--text-primary)] mb-2">{stats?.followers ?? '—'}</span>
            <span className="text-[var(--text-secondary)] font-medium">Followers</span>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

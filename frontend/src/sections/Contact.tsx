import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setResult("Sending...");
    
    const formData = new FormData(event.currentTarget);
    // Note: The user needs to replace this with their actual Web3Forms access key
    formData.append("access_key", "cd1fd2fe-9999-4f29-ba70-56ee92a70f0b");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setResult("Message sent successfully!");
        (event.target as HTMLFormElement).reset();
      } else {
        console.log("Error", data);
        setResult(data.message);
      }
    } catch (error) {
      setResult("Something went wrong!");
    }
    
    setIsSubmitting(false);
    setTimeout(() => setResult(""), 5000);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText('balupasumarthi7@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-40 w-full bg-transparent">
      <div className="max-w-4xl mx-auto px-6 text-center" ref={ref}>
        <div className="flex flex-col md:flex-row gap-12">
          
          {/* Left Column - Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full md:w-1/2 flex flex-col justify-center"
          >
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
              Let's <br />
              <span className="text-[var(--text-secondary)]">Connect.</span>
            </h2>
            
            <div className="flex items-center gap-3 mb-10">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span className="text-[var(--text-primary)] font-medium">Available for new opportunities</span>
            </div>

            <div className="space-y-6">
              <div>
                <p className="text-[var(--text-secondary)] text-sm uppercase tracking-wider mb-1">Email</p>
                <div className="flex items-center gap-4">
                  <a href="mailto:balupasumarthi7@gmail.com" className="text-xl font-medium hover:underline">
                    balupasumarthi7@gmail.com
                  </a>
                  <button onClick={handleCopy} className="p-2 rounded-md glass-panel hover:bg-[var(--glass-bg)] transition-colors text-sm">
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>
              
              <div>
                <p className="text-[var(--text-secondary)] text-sm uppercase tracking-wider mb-1">Location</p>
                <p className="text-xl font-medium">India (Open to Relocate)</p>
              </div>

              <div>
                <p className="text-[var(--text-secondary)] text-sm uppercase tracking-wider mb-1">Response Time</p>
                <p className="text-xl font-medium">&lt; 12 Hours</p>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <a href="https://github.com/Baluuuuu06" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full glass-panel flex items-center justify-center hover:bg-[var(--text-primary)] hover:text-[var(--bg)] transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
              </a>
              <a href="https://www.linkedin.com/in/bala-subrahmanyam-pasumarty-05b21434a" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full glass-panel flex items-center justify-center hover:bg-[var(--text-primary)] hover:text-[var(--bg)] transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <a href="https://instagram.com/baluuuuu06_" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full glass-panel flex items-center justify-center hover:bg-[var(--text-primary)] hover:text-[var(--bg)] transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
            </div>
          </motion.div>
          
          {/* Right Column - Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full md:w-1/2"
          >
            <form 
              onSubmit={onSubmit}
              className="glass-panel rounded-3xl p-8 flex flex-col gap-6 relative overflow-hidden"
            >
              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Name</label>
                <input type="text" name="name" className="w-full bg-transparent border-b border-[var(--border)] p-2 focus:outline-none focus:border-[var(--text-primary)] transition-colors" placeholder="John Doe" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Email</label>
                <input type="email" name="Email" className="w-full bg-transparent border-b border-[var(--border)] p-2 focus:outline-none focus:border-[var(--text-primary)] transition-colors" placeholder="john@company.com" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Message</label>
                <textarea name="Message" rows={4} className="w-full bg-transparent border-b border-[var(--border)] p-2 focus:outline-none focus:border-[var(--text-primary)] transition-colors resize-none" placeholder="How can I help you?" required />
              </div>
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="mt-4 px-8 py-4 rounded-full bg-[var(--text-primary)] text-[var(--bg)] font-medium w-full hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:hover:scale-100"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
              
              {/* Success/Error Message */}
              <AnimatePresence>
                {result && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] text-center py-2 px-4 rounded-full glass-panel text-sm font-medium"
                  >
                    {result}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

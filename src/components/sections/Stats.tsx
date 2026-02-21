'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

function AnimatedCounter({ target, suffix = '', prefix = '' }: { target: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const increment = target / steps;
      let current = 0;
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isInView, target]);

  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
}

const stats = [
  { value: 2.4, suffix: 'B+', prefix: '$', label: 'Volume', sublabel: 'Traded' },
  { value: 50, suffix: 'K+', prefix: '', label: 'Strategies', sublabel: 'Active' },
  { value: 150, suffix: 'M', prefix: '$', label: 'AUM', sublabel: 'Protected' },
  { value: 12, suffix: '%', prefix: '', label: 'Avg APY', sublabel: 'Generated' },
  { value: 50, suffix: 'ms', prefix: '<', label: 'Latency', sublabel: 'Execution' },
  { value: 15, suffix: '+', prefix: '', label: 'Chains', sublabel: 'Supported' },
];

export default function Stats() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-500/5 to-transparent pointer-events-none" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber-500 mb-4 block">
            By The Numbers
          </span>
          <h2 className="font-display text-4xl sm:text-5xl text-stone-200">
            Performance <span className="italic text-gradient">Verified</span>
          </h2>
        </motion.div>

        {/* Stats grid - asymmetric layout */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-px bg-stone-800/30 rounded-3xl overflow-hidden">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#0a0908] p-8 lg:p-12 group hover:bg-stone-900/50 transition-colors duration-300"
            >
              <div className="space-y-2">
                <div className="font-mono text-3xl sm:text-4xl lg:text-5xl text-amber-400">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
                </div>
                <div className="text-stone-300 font-medium">{stat.label}</div>
                <div className="text-stone-600 text-sm font-mono uppercase tracking-wider">{stat.sublabel}</div>
              </div>
              
              {/* Hover accent line */}
              <div className="mt-6 h-px bg-gradient-to-r from-amber-500/0 via-amber-500/50 to-amber-500/0 scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

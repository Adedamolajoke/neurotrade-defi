'use client';

import { motion } from 'framer-motion';
import { Brain, Zap, Shield, Globe, BarChart3, Lock, Cpu, Wallet, ArrowUpRight } from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'Neural Intelligence',
    description: 'Machine learning models trained on millions of market data points, predicting movements with unprecedented accuracy.',
    size: 'large',
  },
  {
    icon: Zap,
    title: 'Flash Execution',
    description: 'Sub-50ms trades across all major DEXs.',
    size: 'small',
  },
  {
    icon: Shield,
    title: 'Bank-Grade Security',
    description: 'Multi-sig protection with real-time monitoring.',
    size: 'small',
  },
  {
    icon: BarChart3,
    title: 'Live Analytics',
    description: 'Comprehensive insights into every trade, every decision, every opportunity. Real-time data that matters.',
    size: 'large',
  },
  {
    icon: Globe,
    title: 'Multi-Chain',
    description: 'Ethereum, Solana, L2s unified.',
    size: 'small',
  },
  {
    icon: Lock,
    title: 'Self-Custody',
    description: 'You control your keys, always.',
    size: 'small',
  },
];

export default function Features() {
  return (
    <section className="py-32 relative overflow-hidden noise">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-amber-500/5 to-transparent pointer-events-none" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header - asymmetric */}
        <div className="grid lg:grid-cols-12 gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber-500 mb-4 block">
              Capabilities
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl leading-[1.1]">
              <span className="font-display italic text-gradient">Intelligence</span>
              <br />
              <span className="text-stone-300">Engineered</span>
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 lg:col-start-8 flex items-end"
          >
            <p className="text-stone-400 text-lg leading-relaxed">
              Every feature designed with purpose. Every capability built for performance. 
              This is trading infrastructure for the next generation of DeFi.
            </p>
          </motion.div>
        </div>

        {/* Bento grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`
                group relative
                ${feature.size === 'large' ? 'md:col-span-2 lg:col-span-2' : ''}
              `}
            >
              <div className="h-full glass rounded-2xl p-8 card-hover overflow-hidden relative">
                {/* Subtle gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/0 to-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-stone-800/50 border border-stone-700/50 flex items-center justify-center mb-6 group-hover:border-amber-500/30 group-hover:bg-amber-500/10 transition-all duration-300">
                    <feature.icon className="w-5 h-5 text-amber-500" />
                  </div>

                  {/* Content */}
                  <div className="flex items-start justify-between gap-4">
                    <div className={feature.size === 'large' ? 'max-w-md' : ''}>
                      <h3 className="font-display text-xl text-stone-200 mb-2 group-hover:text-amber-400 transition-colors">
                        {feature.title}
                      </h3>
                      <p className={`text-stone-500 leading-relaxed ${feature.size === 'large' ? 'text-base' : 'text-sm'}`}>
                        {feature.description}
                      </p>
                    </div>
                    
                    <ArrowUpRight className="w-5 h-5 text-stone-600 group-hover:text-amber-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all flex-shrink-0" />
                  </div>

                  {/* Large card extra visual */}
                  {feature.size === 'large' && (
                    <div className="mt-8 flex items-center gap-4">
                      <div className="h-px flex-1 bg-gradient-to-r from-stone-800 to-transparent" />
                      <span className="font-mono text-xs text-stone-600 uppercase tracking-wider">
                        {feature.title === 'Neural Intelligence' ? 'v2.4.1 • 99.7% Accuracy' : 'Real-time • 24/7'}
                      </span>
                    </div>
                  )}
                </div>

                {/* Decorative corner */}
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

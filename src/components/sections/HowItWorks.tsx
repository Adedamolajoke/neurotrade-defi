'use client';

import { motion } from 'framer-motion';
import { Wallet, Settings, Play, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const steps = [
  {
    icon: Wallet,
    step: '01',
    title: 'Connect',
    description: 'Link your wallet securely. Support for MetaMask, WalletConnect, and 20+ providers.',
  },
  {
    icon: Settings,
    step: '02',
    title: 'Configure',
    description: 'Choose AI strategies or customize risk parameters to match your goals.',
  },
  {
    icon: Play,
    step: '03',
    title: 'Activate',
    description: 'Neural networks analyze markets and execute trades automatically.',
  },
  {
    icon: TrendingUp,
    step: '04',
    title: 'Optimize',
    description: 'AI continuously learns and adapts, maximizing your returns 24/7.',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-32 relative overflow-hidden noise">
      <div className="absolute inset-0 pattern-diagonal opacity-30 pointer-events-none" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6"
          >
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber-500 mb-4 block">
              The Process
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl leading-[1.1]">
              <span className="text-stone-300">Four Steps to</span>
              <br />
              <span className="font-display italic text-gradient">Autonomy</span>
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-5 lg:col-start-8 flex items-end"
          >
            <p className="text-stone-400 text-lg">
              From connection to optimization — a streamlined journey to intelligent trading.
            </p>
          </motion.div>
        </div>

        {/* Steps - horizontal with connecting line */}
        <div className="relative">
          {/* Connecting line - hidden on mobile */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-stone-700 to-transparent" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="group"
              >
                <div className="relative">
                  {/* Step number badge */}
                  <div className="w-12 h-12 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center mb-6 relative z-10 group-hover:border-amber-500/50 group-hover:bg-amber-500/10 transition-all duration-300">
                    <span className="font-mono text-sm text-amber-500">{step.step}</span>
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-stone-900/50 border border-stone-800 flex items-center justify-center mb-6 group-hover:border-amber-500/30 transition-colors duration-300">
                    <step.icon className="w-7 h-7 text-stone-400 group-hover:text-amber-400 transition-colors" />
                  </div>

                  {/* Content */}
                  <h3 className="font-display text-xl text-stone-200 mb-2 group-hover:text-amber-400 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-stone-500 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24"
        >
          <div className="glass-elevated rounded-3xl p-8 lg:p-12 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
            
            <div className="relative z-10 grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="font-display text-3xl lg:text-4xl text-stone-200 mb-4">
                  Ready to <span className="italic text-gradient">Begin?</span>
                </h3>
                <p className="text-stone-400 mb-6">
                  Join thousands of traders who have automated their strategy. 
                  Start with as little as $100.
                </p>
                <div className="flex flex-wrap gap-3">
                  {['No coding required', 'Start with $100', 'Full transparency', 'No lock-ups'].map((item) => (
                    <span key={item} className="inline-flex items-center gap-1.5 text-xs text-stone-500 font-mono">
                      <CheckCircle className="w-3 h-3 text-green-500" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 lg:justify-end">
                <Button size="lg" className="btn-lift bg-gradient-to-r from-amber-500 to-amber-600 text-black font-semibold">
                  Launch App
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="border-stone-700 text-stone-300">
                  Schedule Demo
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

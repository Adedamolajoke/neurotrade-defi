'use client';

import { motion } from 'framer-motion';
import { Wallet, Settings, Play, TrendingUp, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const steps = [
  {
    icon: Wallet,
    step: '01',
    title: 'Connect Wallet',
    description: 'Link your existing wallet securely. We support MetaMask, WalletConnect, Coinbase, and 20+ more.',
  },
  {
    icon: Settings,
    step: '02',
    title: 'Configure Strategy',
    description: 'Choose from pre-built AI strategies or customize your own risk parameters and asset preferences.',
  },
  {
    icon: Play,
    step: '03',
    title: 'Activate AI',
    description: 'Our neural networks analyze market conditions in real-time and execute trades automatically.',
  },
  {
    icon: TrendingUp,
    step: '04',
    title: 'Watch It Grow',
    description: 'Monitor performance, receive insights, and let the AI optimize your portfolio 24/7.',
  },
];

const benefits = [
  'No coding required',
  'Start with as little as $100',
  'Full transparency with on-chain proof',
  'Withdraw anytime, no lock-ups',
];

export default function HowItWorks() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 gradient-bg opacity-50" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-green-400 text-sm font-semibold uppercase tracking-wider mb-4 block">
            Getting Started
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Start Trading in <span className="text-gradient">Minutes</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            No complex setup. No steep learning curve. Just connect, configure, and let AI handle the rest.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group relative"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-px">
                  <motion.div
                    className="h-full bg-gradient-to-r from-green-500/50 to-transparent"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.15 + 0.3 }}
                    style={{ transformOrigin: 'left' }}
                  />
                </div>
              )}
              
              <div className="relative">
                <div className="w-24 h-24 rounded-2xl glass flex items-center justify-center mb-6 group-hover:bg-green-500/10 transition-colors duration-300 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <step.icon className="w-10 h-10 text-green-400 relative z-10" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-green-500 text-black text-xs font-bold flex items-center justify-center">
                    {step.step}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Benefits & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-gradient-to-r from-green-500/10 to-cyan-500/10 rounded-3xl blur-xl" />
          <div className="relative glass-dark rounded-2xl p-8 md:p-12 border border-white/10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-bold text-white mb-4">
                  Ready to Let AI Trade for You?
                </h3>
                <p className="text-gray-400 mb-6">
                  Join thousands of traders who have automated their DeFi strategy with NeuroTrade.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={benefit}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-2 text-sm text-gray-300"
                    >
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      {benefit}
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-end">
                <Button size="xl" variant="gradient" className="w-full sm:w-auto">
                  Launch App
                </Button>
                <Button size="xl" variant="glass" className="w-full sm:w-auto">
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

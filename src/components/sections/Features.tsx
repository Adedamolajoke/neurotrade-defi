'use client';

import { motion } from 'framer-motion';
import { Brain, Shield, Zap, Globe, BarChart3, Lock, Cpu, Wallet } from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'Advanced AI Algorithms',
    description: 'Machine learning models trained on millions of data points to predict market movements with high accuracy.',
    gradient: 'from-green-500/20 to-emerald-500/20',
  },
  {
    icon: Zap,
    title: 'Lightning Fast Execution',
    description: 'Sub-50ms trade execution across multiple DEXs and chains. Never miss an opportunity again.',
    gradient: 'from-cyan-500/20 to-blue-500/20',
  },
  {
    icon: Shield,
    title: 'Institutional Security',
    description: 'Multi-sig wallets, real-time risk monitoring, and insurance funds protecting your assets 24/7.',
    gradient: 'from-emerald-500/20 to-teal-500/20',
  },
  {
    icon: BarChart3,
    title: 'Real-Time Analytics',
    description: 'Comprehensive dashboard with portfolio tracking, performance metrics, and AI insights.',
    gradient: 'from-violet-500/20 to-purple-500/20',
  },
  {
    icon: Globe,
    title: 'Multi-Chain Support',
    description: 'Trade across Ethereum, Solana, Arbitrum, Optimism, and more with unified liquidity access.',
    gradient: 'from-orange-500/20 to-amber-500/20',
  },
  {
    icon: Lock,
    title: 'Non-Custodial',
    description: 'You maintain full control of your assets. We never hold your private keys or funds.',
    gradient: 'from-pink-500/20 to-rose-500/20',
  },
  {
    icon: Cpu,
    title: 'Smart Routing',
    description: 'AI automatically finds the best prices and lowest slippage across all major liquidity sources.',
    gradient: 'from-indigo-500/20 to-blue-500/20',
  },
  {
    icon: Wallet,
    title: 'Yield Optimization',
    description: 'Automatically reallocate funds to the highest-yielding opportunities across DeFi protocols.',
    gradient: 'from-lime-500/20 to-green-500/20',
  },
];

export default function Features() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-bg opacity-50" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-green-400 text-sm font-semibold uppercase tracking-wider mb-4 block">
            Features
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Everything You Need to{' '}
            <span className="text-gradient">Trade Like a Pro</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Our AI-powered platform combines cutting-edge technology with intuitive design 
            to give you the ultimate DeFi trading experience.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative glass rounded-2xl p-6 h-full border border-white/5 group-hover:border-white/20 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-6 h-6 text-green-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

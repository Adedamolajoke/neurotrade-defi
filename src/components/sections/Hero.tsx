'use client';

import { motion } from 'framer-motion';
import { ArrowDownRight, Sparkles, Terminal, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 noise">
      {/* Animated background orbs - warm amber/copper */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(245, 158, 11, 0.15) 0%, transparent 70%)',
          }}
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(20, 184, 166, 0.1) 0%, transparent 70%)',
          }}
          animate={{
            x: [0, -40, 0],
            y: [0, -50, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Diagonal grid pattern */}
      <div className="absolute inset-0 pattern-diagonal opacity-50 pointer-events-none" />

      {/* Decorative corner elements */}
      <div className="absolute top-32 left-8 w-px h-32 bg-gradient-to-b from-amber-500/50 to-transparent hidden lg:block" />
      <div className="absolute top-32 left-8 h-px w-32 bg-gradient-to-r from-amber-500/50 to-transparent hidden lg:block" />
      <div className="absolute bottom-32 right-8 w-px h-32 bg-gradient-to-t from-teal-500/30 to-transparent hidden lg:block" />
      <div className="absolute bottom-32 right-8 h-px w-32 bg-gradient-to-l from-teal-500/30 to-transparent hidden lg:block" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left content - asymmetric */}
          <div className="lg:col-span-7 space-y-8">
            {/* Tag */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3"
            >
              <div className="deco-dot" />
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber-500">
                Autonomous Trading Protocol
              </span>
            </motion.div>

            {/* Main headline - editorial style */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.95] tracking-tight">
                <span className="block text-stone-300">Let AI Trade</span>
                <span className="block mt-2">
                  <span className="text-gradient-shift font-display italic">While You</span>
                </span>
                <span className="block mt-2 text-stone-100">Live Your Life</span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg text-stone-400 max-w-lg leading-relaxed font-body"
            >
              Advanced neural networks analyze market conditions and execute trades 
              across DeFi protocols. 24/7 intelligence for maximum returns.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <Button size="lg" className="group btn-lift bg-gradient-to-r from-amber-500 to-amber-600 text-black font-semibold px-8">
                Launch Application
                <ArrowDownRight className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="border-stone-700 text-stone-300 hover:border-amber-500/50 hover:text-amber-400 px-8">
                View Documentation
              </Button>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex gap-12 pt-8 border-t border-stone-800/50 mt-8"
            >
              {[
                { value: '$2.4B+', label: 'Volume Traded' },
                { value: '150ms', label: 'Avg Execution' },
                { value: '99.9%', label: 'Uptime' },
              ].map((stat, i) => (
                <div key={stat.label} className="space-y-1">
                  <div className="font-mono text-2xl text-amber-400">{stat.value}</div>
                  <div className="font-mono text-xs uppercase tracking-wider text-stone-500">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right visual - asymmetric terminal display */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-gradient-to-br from-amber-500/20 via-transparent to-teal-500/10 rounded-3xl blur-2xl opacity-50" />
              
              {/* Terminal window */}
              <div className="relative glass-elevated rounded-2xl overflow-hidden">
                {/* Terminal header */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-stone-800/50 bg-stone-900/50">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <div className="flex-1 text-center">
                    <span className="font-mono text-xs text-stone-500">neurotrade — zsh</span>
                  </div>
                  <Terminal className="w-4 h-4 text-stone-600" />
                </div>

                {/* Terminal content */}
                <div className="p-6 font-mono text-sm space-y-3 bg-black/40">
                  <div className="flex items-center gap-2 text-stone-500">
                    <span className="text-amber-500">❯</span>
                    <span>neurotrade init --strategy=aggressive</span>
                  </div>
                  <div className="text-stone-400 pl-4">Initializing AI engine...</div>
                  <div className="text-green-400 pl-4">✓ Connected to 15 DEXs</div>
                  <div className="text-green-400 pl-4">✓ Neural network loaded (v2.4.1)</div>
                  <div className="text-amber-400 pl-4">⚡ Strategy optimization active</div>
                  
                  <div className="mt-4 p-4 rounded-lg bg-stone-900/50 border border-stone-800">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-stone-400 text-xs uppercase tracking-wider">Live Portfolio</span>
                      <Activity className="w-4 h-4 text-green-400 animate-pulse" />
                    </div>
                    <div className="text-2xl text-white mb-1">$1,247,892.45</div>
                    <div className="flex items-center gap-2 text-green-400 text-sm">
                      <Sparkles className="w-3 h-3" />
                      <span>+12.4% today</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-stone-500 pt-2">
                    <span className="text-amber-500 animate-pulse">❯</span>
                    <span className="animate-pulse">_</span>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                className="absolute -bottom-6 -left-6 glass px-4 py-3 rounded-xl"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="font-mono text-xs text-stone-300">23 Active Trades</span>
                </div>
              </motion.div>

              {/* Decorative element */}
              <motion.div
                className="absolute -top-4 -right-4 w-20 h-20 border border-amber-500/20 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom decorative line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
    </section>
  );
}

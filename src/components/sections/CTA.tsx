'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-32 relative overflow-hidden noise">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-teal-500/5 rounded-full blur-[100px]" />
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Icon */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-amber-500/10 border border-amber-500/20 mb-8"
          >
            <Sparkles className="w-8 h-8 text-amber-500" />
          </motion.div>

          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-stone-200 mb-6 leading-[1.1]">
            The Future of
            <br />
            <span className="italic text-gradient">DeFi Trading</span>
          </h2>
          
          <p className="text-stone-400 text-lg max-w-xl mx-auto mb-10">
            Don&apos;t let opportunities pass you by. Let our AI work for you 24/7, 
            maximizing returns while you focus on what matters most.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button size="lg" className="btn-lift bg-gradient-to-r from-amber-500 to-amber-600 text-black font-semibold px-10 text-lg">
                Start Trading Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button size="lg" variant="outline" className="border-stone-700 text-stone-300 px-10 text-lg">
                Talk to Sales
              </Button>
            </motion.div>
          </div>

          <p className="mt-8 text-sm text-stone-600 font-mono">
            No credit card required. Start with $100 minimum.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

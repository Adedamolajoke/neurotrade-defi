'use client';

import { motion } from 'framer-motion';
import { Github, Twitter, MessageCircle, Send, Linkedin, Mail } from 'lucide-react';

const footerLinks = {
  Product: ['Features', 'Pricing', 'Documentation', 'API', 'Security'],
  Company: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
  Resources: ['Help Center', 'Community', 'Tutorials', 'Status', 'Audits'],
  Legal: ['Privacy', 'Terms', 'Cookies', 'Compliance'],
};

const socialLinks = [
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'Discord', icon: MessageCircle, href: '#' },
  { name: 'Telegram', icon: Send, href: '#' },
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
  { name: 'GitHub', icon: Github, href: '#' },
];

export default function Footer() {
  return (
    <footer className="relative pt-24 pb-8 overflow-hidden border-t border-stone-800/50">
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center">
                  <span className="text-black font-bold text-lg font-display">N</span>
                </div>
                <span className="text-xl font-display text-stone-200">NeuroTrade</span>
              </div>
              <p className="text-stone-500 text-sm mb-6 max-w-xs">
                AI-powered autonomous DeFi trading. Neural networks working 24/7 to maximize your returns.
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="w-10 h-10 rounded-xl bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-500 hover:text-amber-400 hover:border-amber-500/30 transition-colors"
                  >
                    <social.icon className="w-4 h-4" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links], i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <h4 className="font-mono text-xs uppercase tracking-wider text-stone-400 mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-stone-500 text-sm hover:text-amber-400 transition-colors link-underline">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-6 mb-12"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center">
                <Mail className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <h4 className="text-stone-200 font-medium">Stay Updated</h4>
                <p className="text-stone-500 text-sm">Get the latest on AI trading strategies.</p>
              </div>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 md:w-64 px-4 py-3 rounded-xl bg-stone-900 border border-stone-800 text-stone-200 placeholder-stone-600 focus:outline-none focus:border-amber-500/50 transition-colors font-mono text-sm"
              />
              <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-black font-semibold hover:opacity-90 transition-opacity whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </motion.div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-stone-800/50">
          <p className="text-stone-600 text-sm font-mono">
            © 2024 NeuroTrade. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-stone-600 hover:text-stone-400 transition-colors">Privacy</a>
            <a href="#" className="text-stone-600 hover:text-stone-400 transition-colors">Terms</a>
            <a href="#" className="text-stone-600 hover:text-stone-400 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

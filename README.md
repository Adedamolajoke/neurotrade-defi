# NeuroTrade - AI-Powered DeFi Trading Platform

A modern, animated landing page for an AI-driven autonomous DeFi trading protocol built with Next.js 14, React, TypeScript, Tailwind CSS, and Framer Motion.

![NeuroTrade Landing Page](https://github.com/Adedamolajoke/neurotrade-defi/raw/main/public/preview.png)

## 🚀 Features

- **Modern Dark Design** - Sleek, futuristic aesthetic with glassmorphism effects
- **Smooth Animations** - Powered by Framer Motion with scroll-triggered animations
- **Responsive Layout** - Fully responsive across all devices
- **Interactive Elements** - Hover effects, animated counters, and micro-interactions
- **Performance Optimized** - Static export for fast loading and deployment

## 📋 Sections

1. **Navbar** - Sticky navigation with mobile menu and scroll effects
2. **Hero** - Animated hero with live trading visualization mockup
3. **Features** - 8 feature cards showcasing platform capabilities
4. **Stats** - Animated counters with trading statistics
5. **How It Works** - 4-step process explanation with visual flow
6. **CTA** - Call-to-action with gradient background effects
7. **Footer** - Comprehensive footer with links and newsletter signup

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **UI Components**: Custom-built with Radix UI primitives
- **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Adedamolajoke/neurotrade-defi.git
cd neurotrade-defi
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

The static export will be generated in the `dist` folder.

## 📁 Project Structure

```
neurotrade-defi/
├── src/
│   ├── app/
│   │   ├── layout.tsx      # Root layout with fonts and metadata
│   │   ├── page.tsx        # Main landing page
│   │   └── globals.css     # Global styles and animations
│   ├── components/
│   │   ├── sections/       # Page sections (Hero, Features, etc.)
│   │   └── ui/            # Reusable UI components
│   └── lib/
│       └── utils.ts        # Utility functions
├── public/                 # Static assets
├── dist/                   # Build output (generated)
├── next.config.ts          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies and scripts
```

## 🎨 Design System

- **Colors**: Dark theme with green/cyan accent gradients
- **Typography**: Geist font family for modern readability
- **Spacing**: Consistent 4px grid system
- **Effects**: Glassmorphism, glow effects, and subtle animations

## 📝 License

MIT License - feel free to use this template for your projects.

## 🤝 Credits

Built by [Adedamolajoke](https://github.com/Adedamolajoke)

---

**NeuroTrade** - The Future of AI-Powered DeFi Trading 🚀

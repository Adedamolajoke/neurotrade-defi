import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import Features from '@/components/sections/Features';
import Stats from '@/components/sections/Stats';
import HowItWorks from '@/components/sections/HowItWorks';
import CTA from '@/components/sections/CTA';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      {/* Background gradient */}
      <div className="fixed inset-0 bg-[#0a0a0a]" />
      <div className="fixed inset-0 gradient-bg pointer-events-none" />
      
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Features />
        <Stats />
        <HowItWorks />
        <CTA />
        <Footer />
      </div>
    </main>
  );
}

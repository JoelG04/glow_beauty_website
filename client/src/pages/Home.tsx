import Navbar from '@/components/glow-beauty/Navbar';
import Hero from '@/components/glow-beauty/Hero';
import TrustBadges from '@/components/glow-beauty/TrustBadges';
import BentoGrid from '@/components/glow-beauty/BentoGrid';
import ProductsGrid from '@/components/glow-beauty/ProductsGrid';
import Testimonials from '@/components/glow-beauty/Testimonials';
import CTABanner from '@/components/glow-beauty/CTABanner';
import Newsletter from '@/components/glow-beauty/Newsletter';
import Footer from '@/components/glow-beauty/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustBadges />
        <BentoGrid />
        <ProductsGrid />
        <Testimonials />
        <CTABanner />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

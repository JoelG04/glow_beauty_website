import { useEffect, useRef } from 'react';
import { Sparkles, Shield, Calendar } from 'lucide-react';

export default function CTABanner() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: Sparkles,
      title: 'Asesoría de imagen personalizada',
    },
    {
      icon: Shield,
      title: 'Garantía de cuidado capilar',
    },
    {
      icon: Calendar,
      title: 'Citas flexibles y puntuales',
    },
  ];

  return (
    <section className="py-24 px-6 bg-background">
      <div className="container max-w-7xl">
        <div
          ref={containerRef}
          className="scroll-reveal rounded-3xl overflow-hidden shadow-premium min-h-[400px] flex items-center justify-center relative"
        style={{
          backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663556523774/X3nHirocyyFUzGHhTrtTUr/glow-cta-banner-5Hce6S6nCnxQS42Sp4b6Xy.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40" />

          {/* Content */}
          <div className="relative z-10 text-center text-white max-w-3xl px-6">
            <h2 className="text-5xl md:text-6xl font-bold mb-12">¿Lista para tu transformación Glow?</h2>

            {/* Value Propositions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="flex flex-col items-center gap-3">
                    <Icon size={32} className="text-primary" />
                    <p className="font-medium">{feature.title}</p>
                  </div>
                );
              })}
            </div>

            {/* CTA Button */}
            <a href="https://wa.me/50671030086" target="_blank" rel="noopener noreferrer" className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 transition-transform duration-300 shadow-premium inline-block">
              Escríbenos por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

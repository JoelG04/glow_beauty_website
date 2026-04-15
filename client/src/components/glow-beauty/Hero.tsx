import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const labelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const elements = [
      { ref: labelRef, delay: '0.2s' },
      { ref: headlineRef, delay: '0.4s' },
      { ref: subheadlineRef, delay: '0.6s' },
      { ref: ctaRef, delay: '0.8s' },
    ];

    elements.forEach(({ ref, delay }) => {
      if (ref.current) {
        ref.current.style.setProperty('animation-delay', delay);
        ref.current.classList.add('animate-blur-in');
      }
    });
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-[68px]"
    >
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663556523774/X3nHirocyyFUzGHhTrtTUr/glow-hero-background-5GMfPnMPY6THKVqHgqc8NE.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Gradient Overlay */}
      <div
        className="absolute inset-0 z-1"
        style={{
          background: 'linear-gradient(to top, rgba(250, 250, 248, 1) 0%, rgba(250, 250, 248, 0.5) 30%, transparent 60%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 container max-w-4xl text-center px-6">
        {/* Label */}
        <div
          ref={labelRef}
          className="opacity-0 mb-6 inline-block"
        >
          <span className="text-accent font-semibold text-sm tracking-[0.3em] uppercase">
            Belleza Profesional
          </span>
        </div>

        {/* Headline */}
        <h1
          ref={headlineRef}
          className="opacity-0 text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight"
        >
          Descubre el brillo natural de tu cabello
        </h1>

        {/* Subheadline */}
        <p
          ref={subheadlineRef}
          className="opacity-0 text-lg md:text-xl text-foreground/70 mb-8 max-w-2xl mx-auto"
        >
          Expertos en colorimetría, tratamientos capilares de alta gama y cuidado personal en San José. Transforma tu imagen con resultados que enamoran.
        </p>

        {/* CTA Button */}
        <button
          ref={ctaRef}
          className="opacity-0 bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 transition-transform duration-300 shadow-premium"
        >
          Agenda tu Cita Hoy
        </button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2 animate-pulse">
          <span className="text-foreground/50 text-sm">Desplázate</span>
          <ChevronDown size={24} className="text-foreground/50" />
        </div>
      </div>
    </section>
  );
}

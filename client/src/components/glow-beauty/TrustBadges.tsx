import { Sparkles, Droplet, Smile, MapPin } from 'lucide-react';
import { useEffect, useRef } from 'react';

const badges = [
  {
    icon: Sparkles,
    title: 'Expertos en Color',
    description: 'Especialistas en balayage, corrección de color y rubios perfectos.',
  },
  {
    icon: Droplet,
    title: 'Productos Premium',
    description: 'Utilizamos marcas exclusivas como BIOTOP, Alfaparf y Elgon.',
  },
  {
    icon: Smile,
    title: 'Atención Personalizada',
    description: 'Diagnóstico capilar y facial adaptado a tus necesidades únicas.',
  },
  {
    icon: MapPin,
    title: 'Ubicación Céntrica',
    description: 'Instalaciones modernas y cómodas en Desamparados, San José.',
  },
];

export default function TrustBadges() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('[data-badge]');
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('revealed');
              }, index * 80);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 px-6 bg-background">
      <div className="container max-w-7xl">
        <div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {badges.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <div
                key={index}
                data-badge
                className="scroll-reveal p-6 bg-card rounded-3xl shadow-premium border border-border"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Icon className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">{badge.title}</h3>
                    <p className="text-sm text-foreground/70">{badge.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

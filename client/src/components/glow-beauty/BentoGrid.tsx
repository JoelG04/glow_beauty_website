import { useEffect, useRef } from 'react';
import { Sparkles, Droplets, ShoppingBag } from 'lucide-react';

export default function BentoGrid() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('[data-bento-item]');
            items.forEach((item, index) => {
              setTimeout(() => {
                item.classList.add('revealed');
              }, index * 100);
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
      <div ref={containerRef} className="container max-w-7xl">
        {/* Main Bento Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-[300px_300px] gap-6"
        >
          {/* Large Block - Image + Overlay Card */}
          <div
            data-bento-item
            className="scroll-reveal md:col-span-2 md:row-span-2 rounded-3xl overflow-hidden shadow-premium relative group"
          >
            <div
              className="w-full h-full bg-cover bg-center"
              style={{
                backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663556523774/X3nHirocyyFUzGHhTrtTUr/glow-bento-showcase-kds4W2QcViAE6hXHQUihXd.webp)',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6">
                <p className="text-foreground font-medium">
                  Tu espacio de relajación y belleza. En Glow Beauty, combinamos técnica avanzada con productos de lujo para resaltar tu mejor versión.
                </p>
              </div>
            </div>
          </div>

          {/* Feature Card 1 */}
          <div
            data-bento-item
            className="scroll-reveal rounded-3xl p-6 bg-card shadow-premium border border-border hover:scale-[1.02] transition-transform duration-300"
          >
            <div className="p-3 bg-accent/10 rounded-full w-fit mb-4">
              <Sparkles className="text-accent" size={24} />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Colorimetría Avanzada</h3>
            <p className="text-sm text-foreground/70">
              Diseñamos el tono perfecto para ti, cuidando la integridad de tu cabello en cada paso.
            </p>
          </div>

          {/* Feature Card 2 */}
          <div
            data-bento-item
            className="scroll-reveal rounded-3xl p-6 bg-card shadow-premium border border-border hover:scale-[1.02] transition-transform duration-300"
          >
            <div className="p-3 bg-accent/10 rounded-full w-fit mb-4">
              <Droplets className="text-accent" size={24} />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Tratamientos Restauradores</h3>
            <p className="text-sm text-foreground/70">
              Devuelve la vida, el brillo y la suavidad a tu cabello con nuestras terapias de hidratación profunda.
            </p>
          </div>

          {/* Feature Card 3 */}
          <div
            data-bento-item
            className="scroll-reveal rounded-3xl p-6 bg-card shadow-premium border border-border hover:scale-[1.02] transition-transform duration-300"
          >
            <div className="p-3 bg-accent/10 rounded-full w-fit mb-4">
              <ShoppingBag className="text-accent" size={24} />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Tienda de Belleza</h3>
            <p className="text-sm text-foreground/70">
              Encuentra los mejores productos profesionales para mantener los resultados del salón en casa.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

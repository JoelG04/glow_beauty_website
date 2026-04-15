import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'María F.',
    city: 'San José',
    rating: 5,
    quote: 'El mejor balayage que me han hecho. Mi cabello quedó súper brillante y el color es exactamente lo que pedí.',
    service: 'Balayage',
  },
  {
    name: 'Laura G.',
    city: 'Desamparados',
    rating: 5,
    quote: 'Excelente atención y los productos que usan son de primera. El tratamiento de hidratación me salvó el cabello.',
    service: 'Tratamiento BIOTOP',
  },
  {
    name: 'Andrea V.',
    city: 'Curridabat',
    rating: 5,
    quote: 'Me encanta el ambiente del salón, súper relajante. Las chicas son muy profesionales y te asesoran súper bien.',
    service: 'Corrección de Color',
  },
  {
    name: 'Sofía M.',
    city: 'Escazú',
    rating: 5,
    quote: 'Compré el protector térmico por recomendación de ellas y es una maravilla. No deja el cabello pesado.',
    service: 'Producto',
  },
  {
    name: 'Carolina R.',
    city: 'San José',
    rating: 5,
    quote: 'Fui por un retoque de rubio y salí fascinada. Cuidan mucho que el cabello no se maltrate.',
    service: 'Retoque de Rubio',
  },
  {
    name: 'Daniela P.',
    city: 'Alajuelita',
    rating: 5,
    quote: 'El alisado orgánico me dejó el cabello súper manejable y sin frizz. 100% recomendadas.',
    service: 'Alisado Orgánico',
  },
  {
    name: 'Valeria C.',
    city: 'Heredia',
    rating: 5,
    quote: 'Viajo desde Heredia solo para que me atiendan aquí. La calidad del trabajo vale totalmente la pena.',
    service: 'Colorimetría',
  },
  {
    name: 'Natalia S.',
    city: 'San Pedro',
    rating: 5,
    quote: 'Las ampolletas de Semi di Lino que venden aquí son mágicas. Mi cabello recuperó su brillo natural.',
    service: 'Producto',
  },
  {
    name: 'Gabriela T.',
    city: 'Desamparados',
    rating: 5,
    quote: 'Un servicio al cliente impecable. Te explican cada paso del proceso y te hacen sentir muy cómoda.',
    service: 'Asesoría',
  },
];

function TestimonialCard({ testimonial }: { testimonial: typeof testimonials[0] }) {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-premium border border-border flex-shrink-0 min-h-fit">
      <div className="flex gap-1 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} size={16} className="fill-accent text-accent" />
        ))}
      </div>
      <p className="text-foreground font-serif italic mb-4 text-sm">"{testimonial.quote}"</p>
      <div>
        <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
        <p className="text-xs text-foreground/50">{testimonial.city}</p>
        <p className="text-xs text-accent font-medium mt-1">{testimonial.service}</p>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const tripleTestimonials = [...testimonials, ...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="py-8 px-6 bg-background">
      <div className="container max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-4">Lo que dicen nuestros clientes</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Testimonios reales de clientes satisfechos con nuestros servicios y productos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[350px] overflow-hidden">
          {/* Column 1 - Scroll Down */}
          <div className="relative overflow-hidden rounded-3xl">
            <div className="animate-scroll-down-testimonials space-y-6 pb-6">
              {tripleTestimonials.map((testimonial, index) => (
                <TestimonialCard key={index} testimonial={testimonial} />
              ))}
            </div>
            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-background to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none" />
          </div>

          {/* Column 2 - Scroll Up */}
          <div className="relative overflow-hidden rounded-3xl">
            <div className="animate-scroll-up-testimonials space-y-6 pb-6">
              {tripleTestimonials.map((testimonial, index) => (
                <TestimonialCard key={index} testimonial={testimonial} />
              ))}
            </div>
            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-background to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none" />
          </div>

          {/* Column 3 - Scroll Down */}
          <div className="relative overflow-hidden rounded-3xl">
            <div className="animate-scroll-down-testimonials space-y-6 pb-6">
              {tripleTestimonials.map((testimonial, index) => (
                <TestimonialCard key={index} testimonial={testimonial} />
              ))}
            </div>
            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-background to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}

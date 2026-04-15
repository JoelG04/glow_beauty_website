import { useState, useEffect, useRef } from 'react';
import { ShoppingCart } from 'lucide-react';

const products = [
  {
    name: 'Balayage & Babylights',
    description: 'Diseño de color personalizado con técnica de degradado natural y dimensión.',
    price: 'Previa Valoración',
    category: 'Servicio',
    badge: 'Más Popular',
    image: 'https://images.unsplash.com/photo-1562322503-c4ab464caf18?w=400&h=400&fit=crop',
  },
  {
    name: 'Corrección de Color',
    description: 'Restauración de tonos no deseados y unificación del color capilar.',
    price: 'Previa Valoración',
    category: 'Servicio',
    badge: 'Especialidad',
    image: 'https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=400&h=400&fit=crop',
  },
  {
    name: 'Tratamiento BIOTOP 911',
    description: 'Terapia de rescate con quinoa para cabellos secos, dañados o procesados.',
    price: 'Consultar',
    category: 'Servicio',
    badge: 'Premium',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop',
  },
  {
    name: 'Alisado Orgánico',
    description: 'Reducción de frizz y volumen con ingredientes naturales, sin dañar la hebra.',
    price: 'Consultar',
    category: 'Servicio',
    badge: 'Nuevo',
    image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400&h=400&fit=crop',
  },
  {
    name: 'Semi di Lino Sublime',
    description: 'Ampolletas de brillo extremo y protección contra la contaminación.',
    price: '₡15,000',
    category: 'Producto',
    badge: 'Top Ventas',
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop',
  },
  {
    name: 'Spray Fijador Elgon',
    description: 'Fijación flexible y brillo luminoso para peinados duraderos.',
    price: '₡12,500',
    category: 'Producto',
    badge: 'Recomendado',
    image: 'https://images.unsplash.com/photo-1596178065887-8f88fcff8d4c?w=400&h=400&fit=crop',
  },
  {
    name: 'Protector Térmico Glow',
    description: 'Escudo contra el calor de planchas y secadoras, previene puntas abiertas.',
    price: '₡10,000',
    category: 'Producto',
    badge: 'Esencial',
    image: 'https://images.unsplash.com/photo-1596178065887-8f88fcff8d4c?w=400&h=400&fit=crop',
  },
  {
    name: 'Kit Cuidado Facial',
    description: 'Rutina básica de limpieza, hidratación y protección solar para todo tipo de piel.',
    price: '₡25,000',
    category: 'Producto',
    badge: 'Oferta',
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop',
  },
];

const categories = ['Todos', 'Servicio', 'Producto'];

export default function ProductsGrid() {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [sliderPosition, setSliderPosition] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeCategory === 'Todos') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter((p) => p.category === activeCategory));
    }
  }, [activeCategory]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('[data-product]');
            items.forEach((item, index) => {
              setTimeout(() => {
                item.classList.add('revealed');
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

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    const index = categories.indexOf(category);
    setSliderPosition(index * (100 / categories.length));
  };

  return (
    <section id="services" className="py-8 px-6 bg-background">
      <div className="container max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-4">Servicios & Productos</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Descubre nuestra selección completa de servicios profesionales y productos de belleza premium.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center mb-12">
          <div className="relative inline-flex bg-muted rounded-full p-1">
            {/* Animated Background Slider */}
            <div
              className="absolute top-1 left-1 h-[calc(100%-8px)] bg-primary rounded-full transition-all duration-300"
              style={{
                width: `calc(${100 / categories.length}% - 8px)`,
                transform: `translateX(calc(${sliderPosition}% * ${categories.length}))`,
              }}
            />
            {/* Category Buttons */}
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`relative px-6 py-2 rounded-full font-semibold transition-colors duration-300 ${
                  activeCategory === category
                    ? 'text-primary-foreground'
                    : 'text-foreground/70 hover:text-foreground'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {filteredProducts.map((product, index) => (
            <div
              key={index}
              data-product
              className="scroll-reveal group rounded-3xl overflow-hidden shadow-premium bg-card border border-border hover:scale-[1.02] transition-transform duration-300"
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {/* Badge */}
                <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-semibold">
                  {product.badge}
                </div>
                {/* Quick Add Button */}
                <button className="absolute bottom-4 right-4 bg-primary text-primary-foreground p-3 rounded-full opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-premium">
                  <ShoppingCart size={20} />
                </button>
              </div>
              {/* Content */}
              <div className="p-6">
                <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{product.name}</h3>
                <p className="text-sm text-foreground/70 mb-4 line-clamp-2">{product.description}</p>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-accent">{product.price}</span>
                  <span className="text-xs text-foreground/50">{product.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

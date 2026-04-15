import { Instagram, Facebook, MessageCircle } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navColumns = [
    {
      title: 'Tienda',
      links: ['Cuidado Capilar', 'Cuidado Facial', 'Herramientas', 'Ofertas'],
    },
    {
      title: 'Acerca de',
      links: ['Nuestra Historia', 'El Salón', 'Testimonios', 'Blog de Belleza'],
    },
    {
      title: 'Soporte',
      links: ['Contacto', 'Ubicación', 'Preguntas Frecuentes', 'Políticas de Cita'],
    },
  ];

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: MessageCircle, href: 'https://wa.me/50671030086', label: 'WhatsApp' },
  ];

  return (
    <footer className="relative bg-card text-foreground pt-24 pb-8 overflow-hidden">
      {/* Watermark Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <h1
          className="font-bold opacity-10"
          style={{
            fontSize: 'clamp(200px, 30vw, 500px)',
            lineHeight: 1,
            whiteSpace: 'nowrap',
          }}
        >
          Glow
        </h1>
      </div>

      {/* Content */}
      <div className="relative z-10 container max-w-7xl px-6">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-12">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <img src="/logo.jpg" alt="Glow Beauty Logo" className="h-16 w-16 mb-2 rounded-full object-cover" />
            <p className="text-foreground/70 text-sm">Tu belleza, nuestra pasión.</p>
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="p-3 bg-background rounded-full hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation Columns */}
          {navColumns.map((column, index) => (
            <div key={index}>
              <h4 className="font-semibold text-foreground mb-4">{column.title}</h4>
              <ul className="space-y-2">
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a href="#" className="text-foreground/70 hover:text-foreground transition-colors text-sm">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-foreground/70">
          <p>&copy; {currentYear} Glow Beauty. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition-colors">
              Política de Privacidad
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Términos de Servicio
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

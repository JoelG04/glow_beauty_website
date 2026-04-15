import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Inicio', href: '#home' },
    { label: 'Servicios', href: '#services' },
    { label: 'Tienda', href: '#shop' },
    { label: 'Testimonios', href: '#testimonials' },
    { label: 'Contacto', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'backdrop-blur-md bg-[rgba(255,255,255,0.4)] border-b border-[rgba(255,255,255,0.32)]' : 'bg-transparent'
      }`}
      style={{
        margin: '12px 12px 0 12px',
        borderRadius: '24px',
        maxWidth: 'calc(100% - 24px)',
        left: '12px',
        right: '12px',
        boxShadow: isScrolled ? 'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.04) 0px 3px 3px -1.5px, rgba(42, 51, 70, 0.04) 0px 6px 6px -3px, rgba(14, 63, 126, 0.04) 0px 12px 12px -6px, rgba(14, 63, 126, 0.04) 0px 24px 24px -12px' : 'none',
      }}
    >
      <div className="h-[68px] px-6 lg:px-8 flex items-center justify-between">
        {/* Logo - Centered */}
        <div className="absolute left-1/2 transform -translate-x-1/2">
          <img src="/logo.jpg" alt="Glow Beauty Logo" className="h-12 w-12 rounded-full object-cover" />
        </div>

        {/* Left Navigation Links - Desktop */}
        <div className="hidden lg:flex gap-8 flex-1">
          {navLinks.slice(0, 2).map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-foreground/70 hover:text-foreground transition-colors text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Navigation Links + Icons - Desktop */}
        <div className="hidden lg:flex gap-8 flex-1 justify-end items-center">
          {navLinks.slice(2).map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-foreground/70 hover:text-foreground transition-colors text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
          <a href="https://wa.me/50671030086" target="_blank" rel="noopener noreferrer" className="bg-primary text-primary-foreground px-6 py-2 rounded-full text-sm font-semibold hover:scale-105 transition-transform duration-300">
            WhatsApp
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden ml-auto">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 hover:bg-background rounded-lg transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden transition-all duration-300 lg:hidden ${
          isOpen ? 'max-h-64' : 'max-h-0'
        }`}
      >
        <div className="px-6 py-4 border-t border-border space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block text-foreground/70 hover:text-foreground transition-colors font-medium"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href="https://wa.me/50671030086" target="_blank" rel="noopener noreferrer" className="w-full text-center bg-primary text-primary-foreground px-6 py-2 rounded-full text-sm font-semibold hover:scale-105 transition-transform duration-300 block">
            WhatsApp
          </a>
        </div>
      </div>
    </nav>
  );
}

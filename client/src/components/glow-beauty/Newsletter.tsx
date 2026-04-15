import { useState } from 'react';
import { Mail, Check } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section className="py-24 px-6 bg-primary">
      <div className="container max-w-2xl">
        <div className="text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-4">Únete a la comunidad Glow</h2>
          <p className="text-lg text-primary-foreground/90 mb-8">
            Recibe consejos de belleza, acceso anticipado a promociones exclusivas y novedades sobre nuestros productos directamente en tu correo.
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-primary/50" size={20} />
                <input
                  type="email"
                  placeholder="Tu correo electrónico"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-3 rounded-full bg-white/20 backdrop-blur-sm text-primary-foreground placeholder-primary-foreground/50 border border-white/30 focus:outline-none focus:border-white/60 transition-colors"
                />
              </div>
              <button
                type="submit"
                className="bg-accent text-accent-foreground px-8 py-3 rounded-full font-semibold hover:scale-105 transition-transform duration-300 shadow-premium whitespace-nowrap"
              >
                Suscribirme
              </button>
            </form>
          ) : (
            <div className="flex flex-col items-center gap-4 py-8">
              <div className="bg-white/20 rounded-full p-3">
                <Check size={32} className="text-primary-foreground" />
              </div>
              <p className="text-lg font-semibold text-primary-foreground">¡Bienvenida a la comunidad Glow!</p>
              <p className="text-primary-foreground/80">Revisa tu correo para confirmar tu suscripción.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

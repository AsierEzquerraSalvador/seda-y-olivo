"use client";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <p className="text-xl font-bold text-white tracking-wider mb-3">
              SEDA <span className="text-brand-cyan">&</span> OLIVO
            </p>
            <p className="text-white/40 text-sm leading-relaxed">
              Cocina fusión japonesa-mediterránea. Tokio y Santorini en cada
              bocado.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white/70 font-semibold text-sm mb-4 uppercase tracking-wider">
              Explorar
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Menú", href: "#menu" },
                { label: "Experiencia", href: "#experiencia" },
                { label: "Galería", href: "#galeria" },
                { label: "Reservar", href: "#reservas" },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .querySelector(l.href)
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-white/40 hover:text-white/80 transition-colors text-sm cursor-pointer"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white/70 font-semibold text-sm mb-4 uppercase tracking-wider">
              Contacto
            </h4>
            <ul className="space-y-2 text-sm text-white/40">
              <li>
                <a href="tel:+34912345678" className="hover:text-white/80 transition-colors cursor-pointer">
                  +34 912 345 678
                </a>
              </li>
              <li>
                <a href="mailto:hola@sedaolivo.com" className="hover:text-white/80 transition-colors cursor-pointer">
                  hola@sedaolivo.com
                </a>
              </li>
              <li>Calle Ejemplo, 42 — Madrid</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white/70 font-semibold text-sm mb-4 uppercase tracking-wider">
              Síguenos
            </h4>
            <div className="flex gap-4">
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-white/50 hover:text-brand-magenta hover:border-brand-magenta/30 transition-all duration-200 cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              {/* TikTok */}
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-white/50 hover:text-brand-cyan hover:border-brand-cyan/30 transition-all duration-200 cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.43V13a8.27 8.27 0 005.58 2.15v-3.44a4.85 4.85 0 01-2-.7v-.3l2-4.02z" />
                </svg>
              </a>
              {/* Google Maps */}
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps"
                className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-white/50 hover:text-brand-softblue hover:border-brand-softblue/30 transition-all duration-200 cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1118 0z" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-xs">
            &copy; {year} Seda & Olivo. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-xs text-white/30">
            <a href="#" className="hover:text-white/50 transition-colors cursor-pointer">
              Aviso legal
            </a>
            <a href="#" className="hover:text-white/50 transition-colors cursor-pointer">
              Política de privacidad
            </a>
            <a href="#" className="hover:text-white/50 transition-colors cursor-pointer">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

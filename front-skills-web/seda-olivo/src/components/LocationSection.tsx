"use client";

import { motion } from "framer-motion";

export default function LocationSection() {
  return (
    <section id="ubicacion" className="relative py-24 md:py-32 bg-brand-dark">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-brand-cyan text-sm tracking-[0.3em] uppercase mb-3">
            Encuéntranos
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Ubicación & Horarios
          </h2>
          <div className="mt-4 h-px w-20 mx-auto bg-gradient-to-r from-brand-cyan to-brand-magenta" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Address */}
          <motion.div
            className="p-8 rounded-3xl bg-white/[0.02] border border-white/[0.06]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-brand-cyan mb-4">
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1118 0z" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-white mb-3">Dirección</h3>
            <p className="text-white/50 text-sm leading-relaxed">
              Calle Ejemplo, 42<br />
              28001 Madrid<br />
              España
            </p>
            <p className="mt-4 text-white/40 text-xs">
              Metro: Línea 1 — Estación Ejemplo (salida 2)<br />
              Parking disponible en C/ Paralela, 10
            </p>
          </motion.div>

          {/* Schedule */}
          <motion.div
            className="p-8 rounded-3xl bg-white/[0.02] border border-white/[0.06]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <div className="text-brand-magenta mb-4">
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-white mb-3">Horarios</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-white/50">
                <span>Martes – Jueves</span>
                <span className="text-white/70">13:00 – 16:00 / 20:00 – 23:30</span>
              </div>
              <div className="flex justify-between text-white/50">
                <span>Viernes – Sábado</span>
                <span className="text-white/70">13:00 – 16:30 / 20:00 – 00:30</span>
              </div>
              <div className="flex justify-between text-white/50">
                <span>Domingo</span>
                <span className="text-white/70">13:00 – 17:00</span>
              </div>
              <div className="flex justify-between text-white/40">
                <span>Lunes</span>
                <span>Cerrado</span>
              </div>
            </div>
          </motion.div>

          {/* Contact */}
          <motion.div
            className="p-8 rounded-3xl bg-white/[0.02] border border-white/[0.06]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="text-brand-softblue mb-4">
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-white mb-3">Contacto</h3>
            <div className="space-y-3 text-sm">
              <a
                href="tel:+34912345678"
                className="block text-white/50 hover:text-brand-cyan transition-colors cursor-pointer"
              >
                +34 912 345 678
              </a>
              <a
                href="https://wa.me/34912345678"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-white/50 hover:text-brand-cyan transition-colors cursor-pointer"
              >
                WhatsApp
              </a>
              <a
                href="mailto:hola@sedaolivo.com"
                className="block text-white/50 hover:text-brand-cyan transition-colors cursor-pointer"
              >
                hola@sedaolivo.com
              </a>
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <a
            href="#reservas"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("reservas")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-block px-8 py-3.5 rounded-full bg-gradient-to-r from-brand-magenta to-brand-cyan text-white font-semibold hover:shadow-lg hover:shadow-brand-cyan/25 transition-all duration-300 cursor-pointer"
          >
            Reservar mesa
          </a>
        </motion.div>
      </div>
    </section>
  );
}

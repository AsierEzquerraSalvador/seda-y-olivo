"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "¿Tenéis opciones para alérgenos o dietas especiales?",
    a: "Sí. Nuestra carta señala los alérgenos principales. Además, muchos platos se pueden adaptar a intolerancias, vegetarianos o veganos. Indícalo al reservar o al llegar, y nuestro equipo te asesorará.",
  },
  {
    q: "¿Se pueden hacer reservas para grupos grandes?",
    a: "Por supuesto. Aceptamos grupos de hasta 20 personas. Para más de 8 comensales, recomendamos contactar por teléfono o WhatsApp para organizar un menú personalizado.",
  },
  {
    q: "¿Celebráis cumpleaños o eventos privados?",
    a: "Sí, tenemos una zona semi-privada ideal para celebraciones. Ofrecemos menús especiales con maridaje y podemos personalizar detalles como tarta, decoración o ambiente.",
  },
  {
    q: "¿Puedo modificar o cancelar mi reserva?",
    a: "Puedes modificar o cancelar sin coste hasta 24 horas antes. Para cambios de última hora, llámanos directamente y buscaremos la mejor solución.",
  },
  {
    q: "¿Hay parking cerca?",
    a: "Sí, hay un parking público a 50 metros (C/ Paralela, 10). También estamos a 2 minutos de la estación de metro Ejemplo (Línea 1, salida 2).",
  },
  {
    q: "¿Los platos son para compartir?",
    a: "Nuestra filosofía es compartir. Las tapas fusión y los bentos están pensados para pedir varios y disfrutar en grupo. El equipo te ayudará a elegir la cantidad perfecta según los comensales.",
  },
  {
    q: "¿Hacéis take-away o delivery?",
    a: "De momento, Seda & Olivo es una experiencia pensada para disfrutar en el restaurante. Queremos que cada plato llegue a tu mesa en su punto exacto.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark to-brand-night" />

      <div className="relative max-w-3xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-brand-cyan text-sm tracking-[0.3em] uppercase mb-3">
            Dudas
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Preguntas frecuentes
          </h2>
          <div className="mt-4 h-px w-20 mx-auto bg-gradient-to-r from-brand-cyan to-brand-magenta" />
        </motion.div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full text-left p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.12] transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-cyan/40"
                  aria-expanded={isOpen}
                >
                  <div className="flex justify-between items-center gap-4">
                    <span className="text-white/90 font-medium text-sm md:text-base">
                      {faq.q}
                    </span>
                    <motion.span
                      className="text-white/40 shrink-0"
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <svg
                        className="w-5 h-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                      </svg>
                    </motion.span>
                  </div>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="mt-3 text-white/50 text-sm leading-relaxed">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

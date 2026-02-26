"use client";

import { motion } from "framer-motion";

const pillars = [
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Fusión con propósito",
    desc: "No mezclamos por mezclar. Cada combinación cuenta una historia — la del Mediterráneo que viajó al Pacífico y volvió con nuevos sabores.",
  },
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M16.36 16.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M16.36 7.64l1.42-1.42" strokeLinecap="round" />
      </svg>
    ),
    title: "Ambiente inmersivo",
    desc: "Neón magenta, luz azul y texturas orgánicas. Un espacio que te transporta de Santorini al Tokio más vibrante en una sola cena.",
  },
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Platos para compartir",
    desc: "La mesa se llena, las manos se cruzan, los sabores se descubren juntos. Seda & Olivo se disfruta en compañía.",
  },
];

export default function ExperienceSection() {
  return (
    <section
      id="experiencia"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-night to-brand-dark" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-magenta/[0.04] rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-brand-cyan/[0.04] rounded-full blur-[100px]" />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-brand-magenta text-sm tracking-[0.3em] uppercase mb-3">
            Concepto
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            La experiencia
          </h2>
          <p className="text-xl text-white/50 max-w-xl mx-auto font-light">
            Tokio de noche + Santorini al atardecer
          </p>
          <div className="mt-4 h-px w-20 mx-auto bg-gradient-to-r from-brand-magenta to-brand-cyan" />
        </motion.div>

        {/* Pillars */}
        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="group p-8 rounded-3xl bg-white/[0.02] border border-white/[0.06] hover:border-brand-cyan/20 transition-all duration-500 hover:bg-white/[0.04]"
            >
              <div className="text-brand-cyan mb-5 group-hover:text-brand-magenta transition-colors duration-500">
                {pillar.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {pillar.title}
              </h3>
              <p className="text-white/50 leading-relaxed text-sm">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

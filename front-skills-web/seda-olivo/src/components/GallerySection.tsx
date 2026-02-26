"use client";

import { motion } from "framer-motion";

const images = [
  { alt: "Interior del restaurante con iluminación neón azul y magenta", label: "Ambiente" },
  { alt: "Plato de tataki de atún decorado con flores comestibles", label: "Tataki" },
  { alt: "Barra de cócteles con botellas iluminadas", label: "Barra" },
  { alt: "Mesa dispuesta para cena con velas y cerámicas japonesas", label: "Mesa" },
  { alt: "Gyozas de rabo de toro servidas en plato de cerámica", label: "Gyozas" },
  { alt: "Detalle del jardín interior con bambú y piedra", label: "Jardín" },
];

export default function GallerySection() {
  return (
    <section id="galeria" className="relative py-24 md:py-32 bg-brand-dark">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-brand-cyan text-sm tracking-[0.3em] uppercase mb-3">
            Visual
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Galería
          </h2>
          <div className="mt-4 h-px w-20 mx-auto bg-gradient-to-r from-brand-cyan to-brand-magenta" />
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {images.map((img, i) => (
            <motion.div
              key={img.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer bg-brand-night"
            >
              {/* Placeholder gradient (replace with real images) */}
              <div
                className={`absolute inset-0 transition-transform duration-700 group-hover:scale-105 ${
                  i % 3 === 0
                    ? "bg-gradient-to-br from-brand-cyan/20 to-brand-magenta/20"
                    : i % 3 === 1
                    ? "bg-gradient-to-br from-brand-magenta/20 to-brand-softblue/20"
                    : "bg-gradient-to-br from-brand-softblue/20 to-brand-cyan/20"
                }`}
              />
              {/* Glow on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-brand-magenta/20 via-transparent to-brand-cyan/10" />
              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/60 to-transparent">
                <p className="text-white/90 text-sm font-medium">{img.label}</p>
              </div>
              {/* Alt text for accessibility */}
              <span className="sr-only">{img.alt}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

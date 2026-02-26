"use client";

import { motion } from "framer-motion";

const categories = [
  {
    title: "Tapas Fusión",
    items: [
      { name: "Gyoza de rabo de toro", desc: "Masa casera, demi-glace de Pedro Ximénez, cebollino tostado.", price: "14€" },
      { name: "Tataki de atún con salmorejo", desc: "Atún rojo, crema de tomate fría, aceite de albahaca.", price: "18€" },
      { name: "Tempura de flor de calabacín", desc: "Rellena de queso de cabra, miel de trufa.", price: "12€" },
    ],
  },
  {
    title: "Bento Mediterráneo",
    items: [
      { name: "Bento del chef", desc: "4 compartimentos: nigiri de gamba roja, ensaladilla umami, croqueta de jamón ibérico, mochi de aceite de oliva.", price: "28€" },
      { name: "Chirashi mediterráneo", desc: "Arroz de sushi, ventresca, tomate seco, alcaparras, yuzu.", price: "24€" },
    ],
  },
  {
    title: "Cócteles & Maridaje",
    items: [
      { name: "Santorini Sunset", desc: "Gin, ouzo, agua de azahar, tónica cítrica, niebla de limón.", price: "14€" },
      { name: "Neon Negroni", desc: "Campari infusionado con yuzu, vermut artesano, shiso.", price: "15€" },
      { name: "Sake Sangría", desc: "Sake junmai, frutos rojos, canela japonesa, soda.", price: "12€" },
    ],
  },
  {
    title: "Postres con Giro",
    items: [
      { name: "Mochi de aceite de oliva virgen", desc: "Relleno de crema de pistacho siciliano.", price: "10€" },
      { name: "Tarta de yuzu y romero", desc: "Base de almendra, merengue quemado, gel de romero.", price: "11€" },
    ],
  },
];

const firmaPlatos = [
  {
    name: "Cordero a baja temperatura con miso blanco",
    desc: "24h de cocción lenta, berenjena ahumada, granada y salsa de miso caramelizado. Nuestro plato insignia.",
    price: "32€",
  },
  {
    name: "Risotto de calamar con tinta y dashi",
    desc: "Arroz carnaroli, caldo dashi de bonito, tinta de calamar, chips de ajo negro.",
    price: "26€",
  },
  {
    name: "Pulpo a la brasa sobre hummus de edamame",
    desc: "Pulpo gallego, hummus de judía de soja, pimentón de la Vera, aceite de sésamo tostado.",
    price: "28€",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

export default function MenuSection() {
  return (
    <section id="menu" className="relative py-24 md:py-32 bg-brand-dark">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-brand-cyan text-sm tracking-[0.3em] uppercase mb-3">
            La carta
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Menú
          </h2>
          <div className="mt-4 h-px w-20 mx-auto bg-gradient-to-r from-brand-cyan to-brand-magenta" />
        </motion.div>

        {/* Platos firma highlight */}
        <motion.div
          className="mb-20 p-8 md:p-12 rounded-3xl border border-brand-magenta/20 bg-gradient-to-br from-brand-magenta/5 to-brand-cyan/5"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
            ✦ Platos firma
          </h3>
          <p className="text-white/50 mb-8 text-sm">
            Las creaciones que definen Seda & Olivo
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {firmaPlatos.map((item, i) => (
              <motion.div
                key={item.name}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-brand-magenta/30 transition-colors duration-300"
              >
                <div className="flex justify-between items-start mb-3">
                  <h4 className="text-lg font-semibold text-white pr-4">
                    {item.name}
                  </h4>
                  <span className="text-brand-magenta font-bold whitespace-nowrap">
                    {item.price}
                  </span>
                </div>
                <p className="text-white/50 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Categories grid */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: ci * 0.1, duration: 0.6 }}
            >
              <h3 className="text-xl font-bold text-brand-cyan mb-6 tracking-wide">
                {cat.title}
              </h3>
              <div className="space-y-5">
                {cat.items.map((item) => (
                  <div
                    key={item.name}
                    className="group pb-5 border-b border-white/[0.06] last:border-0"
                  >
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="text-base font-medium text-white group-hover:text-brand-cyan transition-colors duration-200">
                        {item.name}
                      </h4>
                      <span className="text-white/60 font-semibold ml-4 whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-white/40 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <a
            href="#reservas"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("reservas")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-block px-8 py-3.5 rounded-full border border-brand-cyan/40 text-brand-cyan hover:bg-brand-cyan/10 transition-all duration-300 font-medium cursor-pointer"
          >
            Reservar mesa
          </a>
        </motion.div>
      </div>
    </section>
  );
}

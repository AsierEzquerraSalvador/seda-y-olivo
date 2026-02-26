"use client";

import { motion } from "framer-motion";

export default function StickyReserveButton() {
  return (
    <motion.div
      className="fixed bottom-6 right-6 z-40 md:hidden"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 0.5 }}
    >
      <a
        href="#reservas"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("reservas")?.scrollIntoView({ behavior: "smooth" });
        }}
        className="flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-brand-magenta to-brand-cyan text-white font-semibold text-sm shadow-lg shadow-brand-magenta/30 hover:shadow-brand-cyan/30 transition-shadow duration-300 cursor-pointer"
        aria-label="Reservar mesa"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Reservar
      </a>
    </motion.div>
  );
}

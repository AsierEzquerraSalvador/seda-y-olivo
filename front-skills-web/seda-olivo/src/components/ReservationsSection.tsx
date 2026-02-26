"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ReservationsSection() {
  const [form, setForm] = useState({
    nombre: "",
    fecha: "",
    hora: "",
    personas: "2",
    preferencias: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClasses =
    "w-full px-4 py-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-brand-cyan/50 focus:border-brand-cyan/50 transition-all duration-200 hover:border-white/20";
  const labelClasses = "block text-sm text-white/60 mb-2 font-medium";

  if (submitted) {
    return (
      <section id="reservas" className="relative py-24 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-night to-brand-dark" />
        <div className="relative max-w-lg mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="p-12 rounded-3xl bg-white/[0.03] border border-brand-cyan/20"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-brand-cyan/10 flex items-center justify-center">
              <svg className="w-8 h-8 text-brand-cyan" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">
              Reserva recibida
            </h3>
            <p className="text-white/50 mb-6">
              Te confirmaremos en breve por email o teléfono. ¡Te esperamos, {form.nombre}!
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="text-brand-cyan text-sm underline underline-offset-4 hover:text-white transition-colors cursor-pointer"
            >
              Hacer otra reserva
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="reservas" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-night to-brand-dark" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-magenta/[0.03] rounded-full blur-[100px]" />

      <div className="relative max-w-xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-brand-magenta text-sm tracking-[0.3em] uppercase mb-3">
            Tu mesa
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-3">
            Reservar
          </h2>
          <p className="text-white/40 text-sm">
            Confirmación rápida · Escríbenos tus preferencias
          </p>
          <div className="mt-4 h-px w-20 mx-auto bg-gradient-to-r from-brand-magenta to-brand-cyan" />
        </motion.div>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="p-8 md:p-10 rounded-3xl bg-white/[0.02] border border-white/[0.06] space-y-5"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          <div>
            <label htmlFor="nombre" className={labelClasses}>
              Nombre
            </label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              required
              placeholder="Tu nombre"
              value={form.nombre}
              onChange={handleChange}
              className={inputClasses}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="fecha" className={labelClasses}>
                Fecha
              </label>
              <input
                type="date"
                id="fecha"
                name="fecha"
                required
                value={form.fecha}
                onChange={handleChange}
                className={inputClasses}
              />
            </div>
            <div>
              <label htmlFor="hora" className={labelClasses}>
                Hora
              </label>
              <select
                id="hora"
                name="hora"
                required
                value={form.hora}
                onChange={handleChange}
                className={inputClasses}
              >
                <option value="" disabled>
                  Selecciona
                </option>
                {["13:00", "13:30", "14:00", "14:30", "20:00", "20:30", "21:00", "21:30", "22:00"].map(
                  (h) => (
                    <option key={h} value={h} className="bg-brand-dark">
                      {h}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="personas" className={labelClasses}>
              Personas
            </label>
            <select
              id="personas"
              name="personas"
              value={form.personas}
              onChange={handleChange}
              className={inputClasses}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n} className="bg-brand-dark">
                  {n} {n === 1 ? "persona" : "personas"}
                </option>
              ))}
              <option value="9+" className="bg-brand-dark">
                9+ (grupo)
              </option>
            </select>
          </div>

          <div>
            <label htmlFor="preferencias" className={labelClasses}>
              Alergias / Preferencias{" "}
              <span className="text-white/30">(opcional)</span>
            </label>
            <textarea
              id="preferencias"
              name="preferencias"
              rows={3}
              placeholder="Cuéntanos si hay algo que debamos saber..."
              value={form.preferencias}
              onChange={handleChange}
              className={`${inputClasses} resize-none`}
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-magenta to-brand-cyan text-white font-semibold text-lg hover:shadow-lg hover:shadow-brand-magenta/25 transition-all duration-300 cursor-pointer active:scale-[0.98]"
          >
            Confirmar reserva
          </button>

          <div className="text-center">
            <a
              href="#ubicacion"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("ubicacion")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-sm text-white/40 hover:text-white/70 transition-colors underline underline-offset-4 cursor-pointer"
            >
              Ver ubicación
            </a>
          </div>
        </motion.form>
      </div>
    </section>
  );
}

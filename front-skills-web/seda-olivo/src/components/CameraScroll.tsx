"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ─── Overlay narratives synced to scroll progress ─── */
interface Overlay {
  range: [number, number];
  content: React.ReactNode;
}

function smoothStep(edge0: number, edge1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

const overlays: Overlay[] = [
  {
    range: [0, 0.15],
    content: (
      <div className="flex flex-col items-center text-center gap-4">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white drop-shadow-2xl">
          SEDA <span className="text-brand-cyan">&</span> OLIVO
        </h1>
        <p className="text-lg md:text-2xl text-brand-santorini/90 font-light max-w-xl">
          Donde el Sol se encuentra con el Dragón.
        </p>
        <a
          href="#menu"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="mt-4 text-sm text-brand-cyan/80 hover:text-brand-cyan transition-colors underline underline-offset-4 cursor-pointer"
        >
          Explorar menú ↓
        </a>
      </div>
    ),
  },
  {
    range: [0.25, 0.45],
    content: (
      <div className="flex flex-col items-center text-center gap-3 max-w-2xl">
        <p className="text-2xl md:text-4xl font-semibold text-white leading-snug">
          Tapas para compartir.<br />
          <span className="text-brand-magenta">Técnica japonesa.</span>{" "}
          <span className="text-brand-cyan">Alma mediterránea.</span>
        </p>
        <p className="text-base md:text-lg text-white/60 font-light">
          Sabores limpios, contrastes precisos, ambiente eléctrico.
        </p>
      </div>
    ),
  },
  {
    range: [0.55, 0.75],
    content: (
      <div className="flex flex-col items-center text-center gap-3 max-w-2xl">
        <p className="text-2xl md:text-4xl font-semibold text-white leading-snug">
          De cita a celebración:<br />
          <span className="text-brand-softblue">un lugar para venir con ganas.</span>
        </p>
        <p className="text-base md:text-lg text-white/60 font-light">
          Cócteles, luz azul, neón magenta y platos firma.
        </p>
      </div>
    ),
  },
  {
    range: [0.85, 1.0],
    content: (
      <div className="flex flex-col items-center text-center gap-5">
        <p className="text-xl md:text-2xl text-white/80 font-light mb-2">
          Tu mesa te espera
        </p>
        <a
          href="#reservas"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("reservas")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="px-10 py-4 rounded-full bg-gradient-to-r from-brand-magenta to-brand-cyan text-white font-semibold text-lg shadow-lg shadow-brand-magenta/30 hover:shadow-brand-cyan/40 hover:scale-105 transition-all duration-300 cursor-pointer animate-glow-pulse"
        >
          Reservar mesa
        </a>
        <a
          href="#menu"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="text-sm text-white/50 hover:text-white/80 transition-colors underline underline-offset-4 cursor-pointer"
        >
          Ver carta
        </a>
      </div>
    ),
  },
];

/* ─── Main Component ─── */
export default function CameraScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameIndexRef = useRef(0);
  const rafRef = useRef<number>(0);
  const progressRef = useRef(0);

  const [manifest, setManifest] = useState<string[] | null>(null);
  const [loadProgress, setLoadProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  /* ─── Fetch manifest ─── */
  useEffect(() => {
    fetch("/frames/manifest.json")
      .then((r) => {
        if (!r.ok) throw new Error("manifest not found");
        return r.json();
      })
      .then((data: string[]) => setManifest(data))
      .catch(() =>
        setError("Falta generar manifest de frames. Ejecuta prebuild/predev.")
      );
  }, []);

  /* ─── Preload images ─── */
  useEffect(() => {
    if (!manifest || manifest.length === 0) return;
    let loaded = 0;
    const total = manifest.length;
    const images: HTMLImageElement[] = new Array(total);

    manifest.forEach((src, i) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        loaded++;
        images[i] = img;
        setLoadProgress(Math.round((loaded / total) * 100));
        if (loaded === total) {
          imagesRef.current = images;
          setReady(true);
        }
      };
      img.onerror = () => {
        loaded++;
        setLoadProgress(Math.round((loaded / total) * 100));
        if (loaded === total) {
          imagesRef.current = images;
          setReady(true);
        }
      };
    });
  }, [manifest]);

  /* ─── Draw frame on canvas (contain mode) ─── */
  const draw = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const img = imagesRef.current[index];
    if (!canvas || !img) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;

    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.scale(dpr, dpr);
    }

    ctx.clearRect(0, 0, w, h);

    // "contain" fit
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = w / h;
    let dw: number, dh: number, dx: number, dy: number;

    if (imgRatio > canvasRatio) {
      dw = w;
      dh = w / imgRatio;
      dx = 0;
      dy = (h - dh) / 2;
    } else {
      dh = h;
      dw = h * imgRatio;
      dx = (w - dw) / 2;
      dy = 0;
    }

    ctx.drawImage(img, dx, dy, dw, dh);
  }, []);

  /* ─── Scroll → frame mapping ─── */
  useEffect(() => {
    if (!ready) return;

    const totalFrames = imagesRef.current.length;
    if (totalFrames === 0) return;

    const onScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrollable = container.scrollHeight - window.innerHeight;
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / scrollable));

      progressRef.current = progress;
      setScrollProgress(progress);

      const newIndex = Math.min(
        Math.floor(progress * totalFrames),
        totalFrames - 1
      );

      if (newIndex !== frameIndexRef.current) {
        frameIndexRef.current = newIndex;
        cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => draw(newIndex));
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    // Draw first frame
    draw(0);
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, [ready, draw]);

  /* ─── Resize handler ─── */
  useEffect(() => {
    if (!ready) return;
    const onResize = () => draw(frameIndexRef.current);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [ready, draw]);

  /* ─── Error state ─── */
  if (error) {
    return (
      <div className="h-screen flex items-center justify-center bg-brand-dark text-white">
        <div className="text-center p-8 bg-red-900/30 border border-red-500/40 rounded-2xl max-w-md">
          <p className="text-xl font-semibold mb-2">⚠ Frames no disponibles</p>
          <p className="text-white/70">{error}</p>
          <code className="block mt-4 text-sm bg-black/40 p-3 rounded-lg text-brand-cyan">
            npm run predev
          </code>
        </div>
      </div>
    );
  }

  /* ─── Loading state ─── */
  if (!ready) {
    return (
      <div className="h-screen flex items-center justify-center bg-brand-dark">
        <div className="flex flex-col items-center gap-6">
          <h2 className="text-2xl font-bold text-white tracking-wider">
            SEDA <span className="text-brand-cyan">&</span> OLIVO
          </h2>
          <div className="w-64 h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brand-cyan to-brand-magenta rounded-full transition-all duration-200"
              style={{ width: `${loadProgress}%` }}
            />
          </div>
          <p className="text-white/40 text-sm">{loadProgress}%</p>
        </div>
      </div>
    );
  }

  /* ─── Main hero render ─── */
  return (
    <div ref={containerRef} className="relative" style={{ height: "380vh" }}>
      {/* Sticky canvas */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-brand-dark">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          aria-hidden="true"
        />

        {/* Overlays */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <AnimatePresence mode="wait">
            {overlays.map((overlay, i) => {
              const [start, end] = overlay.range;
              const fadeIn = smoothStep(start, start + 0.04, scrollProgress);
              const fadeOut = 1 - smoothStep(end - 0.04, end, scrollProgress);
              const opacity = Math.min(fadeIn, fadeOut);
              const visible = opacity > 0.01;

              if (!visible) return null;

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                  animate={{
                    opacity,
                    y: 0,
                    filter: `blur(${(1 - opacity) * 6}px)`,
                  }}
                  exit={{ opacity: 0, y: -10, filter: "blur(8px)" }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="absolute px-6 pointer-events-auto"
                >
                  {overlay.content}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Scroll indicator */}
        {scrollProgress < 0.08 && (
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
          >
            <span className="text-white/40 text-xs tracking-widest uppercase">
              Scroll
            </span>
            <motion.div
              className="w-5 h-8 border-2 border-white/30 rounded-full flex justify-center"
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <motion.div
                className="w-1 h-2 bg-white/60 rounded-full mt-1.5"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

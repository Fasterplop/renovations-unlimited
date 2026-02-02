import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-screen min-h-[800px] w-full flex flex-col justify-center items-center overflow-hidden">
      
      {/* Fondo con Parallax */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-brand-navy/60 mix-blend-multiply z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-20" />
        {/* Imagen de construcción comercial (Estructura Metálica) */}
        <img 
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop" 
          alt="Commercial Construction Background" 
          className="w-full h-full object-cover grayscale opacity-60"
        />
      </motion.div>

      {/* Contenido Principal */}
      <div className="relative z-30 container mx-auto px-6 flex flex-col items-center text-center">
        
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex flex-col items-center"
        >
            <span className="text-brand-orange font-bold tracking-[0.3em] text-sm md:text-base mb-6 uppercase">
                Premium Commercial Construction
            </span>

            {/* TIPOGRAFÍA GIGANTE */}
            <h1 className="font-display font-bold text-[12vw] md:text-[9rem] lg:text-[11rem] leading-[0.85] tracking-tighter text-white drop-shadow-2xl">
                RENOVATIONS
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">
                    UNLIMITED
                </span>
            </h1>
        </motion.div>

        <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mt-8 text-gray-300 max-w-xl text-lg md:text-xl font-light leading-relaxed"
        >
            Expertos en <span className="text-brand-orange font-bold">Metal Framing</span>, <span className="text-white">Drywall</span> y acabados de alto nivel para el mercado de Florida.
        </motion.p>
      </div>

      {/* Indicador de Scroll */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 z-30 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-gray-500">Scroll</span>
        <ArrowDown className="text-brand-orange w-6 h-6" />
      </motion.div>
    </section>
  );
}
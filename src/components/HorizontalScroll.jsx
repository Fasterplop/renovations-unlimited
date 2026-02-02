import React, { useRef } from "react";
import { motion, useTransform, useScroll } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "Torre Corporativa",
    sub: "Gestión de Obra",
    img: "/project-management.webp" // Foto de los ingenieros frente al edificio
  },
  {
    id: 2,
    title: "Oficinas Executive",
    sub: "Acabados Premium",
    img: "/interior-finished.webp" // Foto de la recepción terminada
  },
  {
    id: 3,
    title: "Instalación Técnica",
    sub: "Metal & Drywall",
    img: "/drywall-worker.webp" // Foto del instalador en el techo
  },
  {
    id: 4,
    title: "Estructura Base",
    sub: "Framing Detallado",
    img: "/framing-detail.webp" // Foto de la estructura de madera/esqueleto
  },
];

export default function HorizontalScroll() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-65%"]);

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-surface">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden pl-10 md:pl-32">
        <motion.div style={{ x }} className="flex gap-8 md:gap-16">
            
            <div className="min-w-[300px] md:min-w-[500px] flex flex-col justify-center">
                <div className="h-1 w-20 bg-brand-orange mb-8"></div>
                <h2 className="font-display text-6xl md:text-8xl text-white uppercase leading-none">
                    Obras <br />
                    <span className="text-gray-700">Recientes</span>
                </h2>
            </div>

            {projects.map((project) => (
                <div key={project.id} className="group relative h-[60vh] w-[80vw] md:w-[40vw] min-w-[300px] overflow-hidden bg-brand-navy border-l border-white/10">
                    <motion.img
                        src={project.img}
                        alt={project.title}
                        className="absolute inset-0 h-full w-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-out"
                    />
                    {/* Gradiente para asegurar legibilidad del texto */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-transparent opacity-90" />
                    
                    <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
                        <span className="text-brand-orange text-xs font-bold tracking-[0.2em] uppercase mb-2 block border border-brand-orange/30 w-fit px-3 py-1 rounded-full bg-brand-orange/10 backdrop-blur-md">
                            {project.sub}
                        </span>
                        <h3 className="font-display text-3xl md:text-5xl text-white uppercase drop-shadow-lg">{project.title}</h3>
                    </div>
                </div>
            ))}
        </motion.div>
      </div>
    </section>
  );
}
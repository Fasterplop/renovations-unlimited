import React from 'react';
import { ArrowRight, LayoutGrid, Ruler, HardHat, CheckCircle2 } from 'lucide-react';

export default function ServicesGrid() {
  return (
    <section className="py-32 relative overflow-hidden" id="services">
        {/* Glow de fondo */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-orange/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10">
            <div className="mb-20 border-b border-white/10 pb-8 flex justify-between items-end">
                <h2 className="font-display text-5xl md:text-7xl text-white uppercase">Nuestra <br /> Técnica</h2>
                <ArrowRight className="w-12 h-12 text-brand-orange hidden md:block" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[450px]">
                
                {/* Service 1: Metal Framing */}
                <div className="group relative bg-surface border border-white/5 p-8 flex flex-col justify-between hover:border-brand-orange/50 transition-colors duration-500 md:col-span-2 overflow-hidden rounded-sm">
                    <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/90 to-transparent z-10"></div>
                    <img src="/drywall-worker.webp" className="absolute right-0 top-0 w-full md:w-3/4 h-full object-cover opacity-40 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" alt="Metal Framing Worker" />
                    
                    <div className="relative z-20">
                        <LayoutGrid className="w-10 h-10 text-brand-orange mb-4" />
                        <h3 className="font-display text-3xl text-white mb-2">Metal Framing</h3>
                        <p className="text-gray-400 max-w-sm">Instalación experta de estructuras metálicas. Muros cortina y sistemas de carga complejos.</p>
                    </div>
                    <div className="relative z-20 w-12 h-12 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-brand-orange group-hover:text-white transition-colors cursor-pointer border border-white/10">
                        <ArrowRight className="w-5 h-5" />
                    </div>
                </div>

                {/* Service 2: Drywall System */}
                <div className="group relative bg-surface border border-white/5 p-8 flex flex-col justify-between hover:border-brand-orange/50 transition-colors duration-500 rounded-sm overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/80 to-transparent z-10"></div>
                    <img src="/framing-detail.webp" className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" alt="Drywall Structure" />

                    <div className="relative z-20">
                        <Ruler className="w-10 h-10 text-brand-orange mb-4" />
                        <div>
                            <h3 className="font-display text-3xl text-white mb-2">Drywall</h3>
                            <p className="text-gray-400 text-sm">Acabados Nivel 5, ensamblajes con clasificación de fuego y precisión milimétrica.</p>
                        </div>
                    </div>
                </div>

                 {/* Service 3: Acoustics */}
                 <div className="group relative bg-surface border border-white/5 p-8 flex flex-col justify-between hover:border-brand-orange/50 transition-colors duration-500 rounded-sm overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/80 to-transparent z-10"></div>
                    {/* Reutilizamos la de interiores para denotar "silencio/confort" */}
                    <img src="/interior-finished.webp" className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" alt="Acoustic Interior" />

                    <div className="relative z-20">
                        <HardHat className="w-10 h-10 text-brand-orange mb-4" />
                        <div>
                            <h3 className="font-display text-3xl text-white mb-2">Acoustics</h3>
                            <p className="text-gray-400 text-sm">Techos suspendidos y paneles absorbentes para oficinas y auditorios.</p>
                        </div>
                    </div>
                </div>

                 {/* Service 4: Project Management */}
                 <div className="group relative bg-surface border border-white/5 p-8 flex flex-col justify-between hover:border-brand-orange/50 transition-colors duration-500 md:col-span-2 overflow-hidden rounded-sm">
                    <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/90 to-transparent z-10"></div>
                    <img src="/project-management.webp" className="absolute right-0 top-0 w-full md:w-3/4 h-full object-cover opacity-40 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" alt="Project Management Team" />
                     <div className="relative z-20">
                        <CheckCircle2 className="w-10 h-10 text-brand-orange mb-4" />
                        <h3 className="font-display text-3xl text-white mb-2">Project Management</h3>
                        <p className="text-gray-400 max-w-sm">Supervisión integral y control de calidad riguroso desde los planos hasta la entrega.</p>
                    </div>
                    <div className="relative z-20 w-12 h-12 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-brand-orange group-hover:text-white transition-colors cursor-pointer border border-white/10">
                        <ArrowRight className="w-5 h-5" />
                    </div>
                 </div>
            </div>
        </div>
    </section>
  );
}

import React, { useEffect, useState } from 'react';
import { ArrowDownRight, Globe, Layers } from 'lucide-react';

export const Hero: React.FC = () => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setMouse({ 
        x: (e.clientX / window.innerWidth - 0.5) * 40,
        y: (e.clientY / window.innerHeight - 0.5) * 40
      });
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-between p-12 overflow-hidden">
        {/* Top Ledger Data */}
        <div className="flex justify-between items-start z-10">
            <div className="flex flex-col gap-1">
                <span className="font-sans text-[10px] font-bold uppercase tracking-[0.3em] text-studio-accent">Volume.05</span>
                <h2 className="font-serif italic text-3xl leading-none">The Architectural Study</h2>
            </div>
            <div className="hidden md:flex flex-col items-end gap-1 font-sans text-[10px] uppercase tracking-widest opacity-40">
                <span>Coordinates: 25.2048° N / 55.2708° E</span>
                <span>Clock: {new Date().toLocaleTimeString()}</span>
            </div>
        </div>

        {/* Main Monolith Title */}
        <div className="relative flex items-center justify-center">
            <div className="absolute left-0 text-vertical h-full hidden lg:flex items-center gap-12 pointer-events-none">
                <span className="font-sans text-[9px] uppercase tracking-[0.8em] opacity-30">PROTOTYPING THE FUTURE OF LOGIC</span>
                <div className="w-[1px] h-32 bg-white/10"></div>
            </div>

            <h1 className="relative font-impact text-[25vw] leading-[0.75] tracking-tighter uppercase chrome-text select-none">
                AARON
                <div 
                    className="absolute -bottom-8 -right-8 w-48 h-48 border border-white/10 rounded-full flex items-center justify-center animate-liquid bg-white/5 backdrop-blur-md"
                    style={{ transform: `translate(${mouse.x}px, ${mouse.y}px)` }}
                >
                    <div className="text-center">
                        <span className="block font-serif italic text-xl text-white">Digital</span>
                        <span className="block font-sans font-bold text-[8px] uppercase tracking-widest text-studio-accent">Architect</span>
                    </div>
                </div>
            </h1>
        </div>

        {/* Footer Navigation Hints */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-12 z-10 border-t border-white/10 pt-8">
            <div className="flex gap-20">
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                        <Globe size={16} className="text-studio-accent" />
                        <span className="font-sans text-[10px] font-bold uppercase tracking-widest">Protocol.V</span>
                    </div>
                    <p className="font-serif text-2xl max-w-xs leading-tight">
                        Synthesizing radical visuals with deterministic code.
                    </p>
                </div>
                <div className="hidden lg:flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                        <Layers size={16} className="text-white/30" />
                        <span className="font-sans text-[10px] font-bold uppercase tracking-widest">Atmosphere</span>
                    </div>
                    <p className="font-sans text-[11px] opacity-40 max-w-[180px]">
                        Architecting high-fidelity digital ecosystems for forward-thinking entities.
                    </p>
                </div>
            </div>

            <button className="group relative flex items-center gap-6 p-8 overflow-hidden bg-white/5 hover:bg-studio-accent transition-all duration-500">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-white/20 group-hover:bg-transparent"></div>
                <span className="font-sans font-bold uppercase tracking-widest text-sm">Open Archive</span>
                <ArrowDownRight size={32} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
        </div>

        {/* Background Texture Element */}
        <span className="absolute bottom-1/2 right-0 translate-x-1/2 -rotate-90 font-sans text-[15vw] font-black opacity-[0.02] pointer-events-none">
            ENGINEERING
        </span>
    </section>
  );
};

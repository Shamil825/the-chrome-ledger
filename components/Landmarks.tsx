
import React, { useRef, useState, useEffect } from 'react';
import { ArrowUpRight, Code, Box } from 'lucide-react';

const RibbonItem: React.FC<{
    title: string;
    category: string;
    image: string;
    index: number;
    scroll: number;
}> = ({ title, category, image, index, scroll }) => {
    const rotation = (scroll * 100) - (index * 30);
    const opacity = 1 - Math.abs(scroll * 4 - index) * 0.5;

    return (
        <div 
            className="absolute top-0 left-0 w-full h-full flex items-center justify-center transition-all duration-700 ease-out preserve-3d"
            style={{ 
                transform: `rotateX(${rotation}deg) translateZ(${Math.abs(rotation) * 2}px)`,
                opacity: Math.max(0.1, opacity)
            }}
        >
            <div className="w-full max-w-5xl glass-panel p-6 grid grid-cols-1 md:grid-cols-2 gap-12 group cursor-pointer hover:border-studio-accent transition-colors">
                <div className="aspect-[4/3] overflow-hidden relative">
                    <img 
                        src={image} 
                        alt={title} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-studio-base/20 group-hover:opacity-0 transition-opacity"></div>
                </div>
                <div className="flex flex-col justify-between py-6">
                    <div>
                        <div className="flex items-center gap-4 mb-4">
                            <span className="font-sans text-[10px] font-bold text-studio-accent tracking-widest uppercase">/ Project.0{index + 1}</span>
                            <div className="h-[1px] flex-grow bg-white/10"></div>
                        </div>
                        <h3 className="font-serif italic text-6xl md:text-8xl leading-none mb-6">{title}</h3>
                        <p className="font-sans text-sm font-light opacity-50 max-w-xs">{category}</p>
                    </div>
                    <div className="flex items-center gap-8">
                        <div className="flex flex-col">
                            <span className="font-sans text-[8px] opacity-30 uppercase">Status</span>
                            <span className="font-sans font-bold text-[10px] uppercase">Live_Archive</span>
                        </div>
                        <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-studio-base transition-all">
                            <ArrowUpRight size={24} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export const Landmarks: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [scroll, setScroll] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            if (!containerRef.current) return;
            const { top, height } = containerRef.current.getBoundingClientRect();
            const winHeight = window.innerHeight;
            const progress = Math.max(0, Math.min(1, -top / (height - winHeight)));
            setScroll(progress);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const projects = [
        { title: "Lumina", category: "Interactive Lighting Engine / WebGL", image: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=1200" },
        { title: "Obelisk", category: "Architectural Asset Ledger / React", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200" },
        { title: "Kinetic", category: "High-Bandwidth Motion Design / WASM", image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1200" },
        { title: "Aura OS", category: "Experimental Interface / Next.js", image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1200" },
    ];

    return (
        <section id="landmarks" ref={containerRef} className="relative h-[400vh] bg-studio-base">
            <div className="sticky top-0 h-screen overflow-hidden flex flex-col items-center justify-center perspective-ribbon">
                <div className="absolute top-24 flex items-center gap-8 z-20">
                    <span className="font-sans text-[10px] font-bold uppercase tracking-[0.5em] opacity-30">SCROLL TO ROTATE ARCHIVE</span>
                    <Box size={16} className="text-studio-accent animate-spin" style={{ animationDuration: '4s' }} />
                </div>
                
                <div className="relative w-full h-full max-w-7xl">
                    {projects.map((p, i) => (
                        <RibbonItem key={i} {...p} index={i} scroll={scroll} />
                    ))}
                </div>

                <div className="absolute bottom-24 flex gap-4 z-20">
                    {projects.map((_, i) => (
                        <div 
                            key={i} 
                            className={`w-12 h-[1px] transition-all duration-500 ${scroll * 4 > i && scroll * 4 < i + 1 ? 'bg-studio-accent w-24' : 'bg-white/10'}`}
                        ></div>
                    ))}
                </div>
            </div>
        </section>
    );
};

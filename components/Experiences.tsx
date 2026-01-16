
import React from 'react';
import { Sparkles, Terminal, Activity, Wind } from 'lucide-react';

const LogicCard: React.FC<{
    icon: React.ReactNode;
    title: string;
    details: string[];
    index: number;
}> = ({ icon, title, details, index }) => (
    <div className="group glass-panel p-12 flex flex-col justify-between min-h-[450px] transition-all duration-500 hover:-translate-y-4 hover:border-studio-accent relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 font-serif italic text-4xl opacity-5 group-hover:opacity-20 group-hover:text-studio-accent transition-all">
            {index + 1}
        </div>

        <div>
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-12 text-white group-hover:bg-studio-accent group-hover:scale-110 transition-all duration-500">
                {icon}
            </div>
            <h3 className="font-serif italic text-5xl mb-8 leading-none">{title}</h3>
            <div className="h-[1px] w-12 bg-studio-accent mb-8"></div>
        </div>

        <ul className="space-y-4">
            {details.map((d, i) => (
                <li key={i} className="font-sans text-[10px] font-bold uppercase tracking-widest opacity-40 group-hover:opacity-100 transition-opacity flex items-center gap-3">
                    <div className="w-1 h-1 bg-studio-accent rounded-full"></div> {d}
                </li>
            ))}
        </ul>
    </div>
);

export const Experiences: React.FC = () => {
  return (
    <section id="experiences" className="py-32 px-12 bg-studio-base">
        <div className="max-w-7xl mx-auto mb-24 flex flex-col lg:flex-row justify-between items-end gap-12">
            <h2 className="font-serif italic text-7xl lg:text-[10rem] leading-none">
                The<br/>Craft.
            </h2>
            <div className="lg:max-w-md space-y-8">
                <span className="font-sans text-[10px] font-bold text-studio-accent tracking-[0.5em] uppercase">// SYSTEM LOGIC</span>
                <p className="font-sans text-lg font-light opacity-60 leading-relaxed">
                    A study of digital texture, performance optimization, and the philosophy of liquid motion. We build for the next generation of sensory interaction.
                </p>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <LogicCard 
                icon={<Sparkles size={24} />} 
                title="Visual" 
                details={["Editorial Grids", "Liquid Motion", "3D Projection"]}
                index={0}
            />
            <LogicCard 
                icon={<Terminal size={24} />} 
                title="Code" 
                details={["Deterministic Logic", "WASM Pipelining", "State Engines"]}
                index={1}
            />
            <LogicCard 
                icon={<Activity size={24} />} 
                title="Ops" 
                details={["Latency Audit", "Scale Architecture", "Edge Delivery"]}
                index={2}
            />
            <LogicCard 
                icon={<Wind size={24} />} 
                title="Motion" 
                details={["Fluid Dynamics", "Physics Loops", "Micro-Feedback"]}
                index={3}
            />
        </div>
    </section>
  );
};

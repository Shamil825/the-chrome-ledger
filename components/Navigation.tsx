
import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-[100] px-12 h-24 flex items-center justify-between transition-all duration-500 ${scrolled ? 'bg-studio-base/80 backdrop-blur-md border-b border-white/5 h-20' : 'bg-transparent'}`}>
        <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-studio-accent transition-colors">
                <div className="w-2 h-2 bg-white rounded-full group-hover:bg-studio-accent transition-colors"></div>
            </div>
            <span className="font-sans font-bold text-sm tracking-widest uppercase">AARON.ISO</span>
        </div>

        <div className="hidden lg:flex items-center gap-16">
            {['Archive', 'Evolution', 'Logic'].map(item => (
                <a key={item} href={`#${item.toLowerCase()}`} className="font-sans text-[10px] font-bold uppercase tracking-[0.3em] hover:text-studio-accent transition-colors">
                    {item}
                </a>
            ))}
        </div>

        <button 
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-4 group"
        >
            <span className="font-sans text-[10px] font-bold uppercase tracking-widest group-hover:text-studio-accent transition-colors">
                {isOpen ? 'Close' : 'Index'}
            </span>
            <div className="w-10 h-10 border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-studio-base transition-all">
                {isOpen ? <X size={18} /> : <Menu size={18} />}
            </div>
        </button>
      </nav>

      <div className={`fixed inset-0 z-[90] bg-studio-base transition-all duration-1000 ease-[cubic-bezier(0.87,0,0.13,1)] ${isOpen ? 'translate-y-0' : '-translate-y-full'}`}>
          <div className="h-full flex flex-col lg:flex-row p-12 lg:p-24 justify-between">
              <div className="flex flex-col justify-center gap-6">
                  <span className="font-sans text-[10px] font-bold text-studio-accent tracking-[0.5em] mb-8 uppercase">// MASTER INDEX</span>
                  {['The Archive', 'The Studio', 'The Process', 'Collaborate'].map((item, i) => (
                      <a 
                        key={item} 
                        href="#"
                        onClick={() => setIsOpen(false)}
                        className="font-serif italic text-6xl lg:text-[10vw] leading-none hover:translate-x-12 transition-all hover:text-studio-accent block group"
                        style={{ transitionDelay: `${i * 100}ms` }}
                      >
                          {item}
                          <ArrowUpRight size={48} className="inline ml-8 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                  ))}
              </div>

              <div className="lg:w-1/3 flex flex-col justify-end gap-12 border-t lg:border-t-0 lg:border-l border-white/10 lg:pl-24 pt-12 lg:pt-0">
                  <div className="space-y-6">
                      <span className="font-sans text-[10px] font-bold opacity-30 uppercase tracking-widest">Digital Presence</span>
                      <div className="flex flex-col gap-4 font-serif italic text-3xl">
                          <a href="#" className="hover:text-studio-accent transition-colors">Instagram</a>
                          <a href="#" className="hover:text-studio-accent transition-colors">LinkedIn</a>
                          <a href="#" className="hover:text-studio-accent transition-colors">GitHub</a>
                      </div>
                  </div>
                  <p className="font-sans text-[10px] opacity-40 uppercase leading-relaxed max-w-xs">
                      Building the future of high-fidelity interaction. <br/>
                      © 2025 AARON STUDIO
                  </p>
              </div>
          </div>
      </div>
    </>
  );
};

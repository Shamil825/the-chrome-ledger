
import React, { useEffect, useState } from 'react';

export const Background: React.FC = () => {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.scrollY / (document.documentElement.scrollHeight - window.innerHeight));
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed inset-0 -z-50 pointer-events-none overflow-hidden bg-studio-base">
        {/* Main Studio Aura */}
        <div 
            className="absolute top-[-20%] left-[-10%] w-[120vw] h-[120vh] opacity-30 blur-[120px] transition-all duration-1000 ease-out"
            style={{ 
                background: `radial-gradient(circle at 50% 50%, rgba(255, 77, 0, ${0.1 * (1 - scroll)}), transparent 70%)`,
                transform: `translateY(${scroll * -100}px)`
            }}
        ></div>

        <div 
            className="absolute bottom-[-10%] right-[-10%] w-[100vw] h-[100vh] opacity-20 blur-[100px] transition-all duration-1000 ease-out"
            style={{ 
                background: `radial-gradient(circle at 50% 50%, rgba(0, 150, 255, ${0.1 * scroll}), transparent 70%)`,
                transform: `translateY(${scroll * 100}px)`
            }}
        ></div>

        {/* Floating Material Shapes */}
        <div 
            className="absolute top-[30%] left-[15%] w-96 h-96 bg-white/5 animate-liquid blur-3xl opacity-20"
            style={{ transform: `scale(${1 + scroll * 0.5})` }}
        ></div>

        {/* Horizontal Data Lines (Editorial feel) */}
        <div className="absolute top-1/4 w-full h-[1px] bg-white/5"></div>
        <div className="absolute top-3/4 w-full h-[1px] bg-white/5"></div>
        <div className="absolute left-1/2 h-full w-[1px] bg-white/5"></div>
    </div>
  );
};

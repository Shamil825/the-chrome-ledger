
import React, { useEffect, useState } from 'react';

export const Cursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
      
      const target = e.target as HTMLElement;
      setIsHovering(
          target.tagName === 'A' || 
          target.tagName === 'BUTTON' || 
          target.closest('a') !== null || 
          target.closest('button') !== null ||
          target.classList.contains('cursor-pointer')
      );
    };

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[99999]" style={{ opacity: isVisible ? 1 : 0 }}>
        {/* The Precision Lens */}
        <div 
            className={`fixed top-0 left-0 border border-white/30 transition-all duration-500 ease-out flex items-center justify-center
                ${isHovering ? 'w-20 h-20 -mt-10 -ml-10 bg-white/10 backdrop-blur-sm' : 'w-8 h-8 -mt-4 -ml-4 bg-transparent'}`}
            style={{ 
                transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
            }}
        >
            {/* Inner Dot */}
            <div className={`w-1 h-1 transition-all duration-300 ${isHovering ? 'bg-studio-accent scale-150' : 'bg-white'}`}></div>
            
            {/* Target lines */}
            <div className={`absolute w-[1px] h-3 bg-white/20 top-0 transition-opacity ${isHovering ? 'opacity-100' : 'opacity-0'}`}></div>
            <div className={`absolute w-[1px] h-3 bg-white/20 bottom-0 transition-opacity ${isHovering ? 'opacity-100' : 'opacity-0'}`}></div>
            <div className={`absolute w-3 h-[1px] bg-white/20 left-0 transition-opacity ${isHovering ? 'opacity-100' : 'opacity-0'}`}></div>
            <div className={`absolute w-3 h-[1px] bg-white/20 right-0 transition-opacity ${isHovering ? 'opacity-100' : 'opacity-0'}`}></div>
        </div>

        {/* Floating Coordinates (Very subtle) */}
        <div 
            className="fixed font-sans text-[7px] font-bold text-white/20 tracking-widest whitespace-nowrap transition-transform duration-200"
            style={{ 
                left: pos.x + 15, 
                top: pos.y + 15,
                display: isHovering ? 'none' : 'block'
            }}
        >
            {pos.x} / {pos.y}
        </div>
    </div>
  );
};

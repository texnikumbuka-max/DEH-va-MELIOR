import React, { useRef, useState } from 'react';

interface Card3DProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const Card3D: React.FC<Card3DProps> = ({ children, className = '', onClick }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined') {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (window.matchMedia('(pointer: coarse)').matches) return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateX = (-y * 5).toFixed(2);
    const rotateY = (x * 5).toFixed(2);
    setTransform(`perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(2px)`);
  };

  const handleMouseLeave = () => {
    setTransform('');
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{ transform }}
      className={`transition-transform duration-150 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
};

interface FlipCard3DProps {
  flipped: boolean;
  onToggle: () => void;
  front: React.ReactNode;
  back: React.ReactNode;
  className?: string;
}

export const FlipCard3D: React.FC<FlipCard3DProps> = ({
  flipped,
  onToggle,
  front,
  back,
  className = '',
}) => {
  return (
    <div className={`perspective-1000 ${className}`}>
      <div
        onClick={onToggle}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggle();
          }
        }}
        className={`relative w-full h-full preserve-3d transition-transform duration-500 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] rounded-xl ${
          flipped ? 'rotate-y-180' : ''
        }`}
      >
        <div className="backface-hidden w-full h-full">{front}</div>
        <div className="backface-hidden rotate-y-180 absolute inset-0 w-full h-full">
          {back}
        </div>
      </div>
    </div>
  );
};

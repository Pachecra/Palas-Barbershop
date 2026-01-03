import React from 'react';

export const HexagonBg: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`absolute pointer-events-none opacity-20 ${className}`}>
      <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-white stroke-[0.5]" style={{ filter: 'drop-shadow(0 0 5px rgba(255,255,255,0.5))' }}>
        <path d="M50 0 L93.3 25 V75 L50 100 L6.7 75 V25 Z" />
      </svg>
    </div>
  );
};

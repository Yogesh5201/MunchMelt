import React from 'react';
import { FloatingScore } from '../types/game';

interface FloatingScoresProps {
  scores: FloatingScore[];
}

export const FloatingScores: React.FC<FloatingScoresProps> = ({ scores }) => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-40">
      {scores.map((s) => (
        <div
          key={s.id}
          style={{
            left: s.x,
            top: s.y,
            transform: `translate(-50%, -50%) scale(${s.scale || 1})`,
          }}
          className="absolute flex flex-col items-center justify-center animate-out fade-out slide-out-to-top duration-700 fill-mode-forwards"
        >
          <span
            style={{ color: s.color }}
            className="text-2xl font-black drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] tracking-wider"
          >
            {s.text}
          </span>
          {s.subText && (
            <span className="text-xs font-extrabold uppercase px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 shadow-md animate-bounce">
              {s.subText}
            </span>
          )}
        </div>
      ))}
    </div>
  );
};

import React, { useEffect, useRef } from 'react';
import { Particle } from '../types/game';

interface ParticleCanvasProps {
  particles: Particle[];
  onParticlesDone?: () => void;
}

export const ParticleCanvas: React.FC<ParticleCanvasProps> = ({ particles }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeParticlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    if (particles.length > 0) {
      activeParticlesRef.current = [...activeParticlesRef.current, ...particles];
    }
  }, [particles]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const list = activeParticlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.2; // Gravity
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          list.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;

        if (p.shape === 'sparkle') {
          // 4-point sparkle star
          ctx.translate(p.x, p.y);
          ctx.beginPath();
          for (let s = 0; s < 4; s++) {
            ctx.rotate(Math.PI / 2);
            ctx.lineTo(p.size, 0);
            ctx.lineTo(p.size * 0.3, p.size * 0.3);
          }
          ctx.closePath();
          ctx.fill();
        } else if (p.shape === 'shard') {
          // Rotated diamond / rectangular sweet flake
          ctx.translate(p.x, p.y);
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        } else {
          // Circle / syrup drop
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, []);

  // Sync canvas size with screen
  useEffect(() => {
    const updateSize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-50"
    />
  );
};

export function createBurstParticles(
  x: number,
  y: number,
  color: string,
  count: number = 24
): Particle[] {
  const particles: Particle[] = [];
  const palette = [color, '#FDE047', '#F97316', '#FFFFFF', '#F59E0B'];

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 3 + Math.random() * 8;
    const shapeType: 'circle' | 'sparkle' | 'shard' = 
      Math.random() < 0.4 ? 'sparkle' : Math.random() < 0.7 ? 'circle' : 'shard';

    particles.push({
      id: Math.random(),
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2, // Slight upward initial pop
      size: 4 + Math.random() * 6,
      color: palette[Math.floor(Math.random() * palette.length)],
      alpha: 1,
      decay: 0.02 + Math.random() * 0.03,
      shape: shapeType,
    });
  }

  return particles;
}

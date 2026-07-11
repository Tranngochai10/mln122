import React, { useEffect, useRef } from 'react';

export default function FloatingBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const smoothPointer = { ...pointer };
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    const handlePointerMove = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    resizeCanvas();

    // Particle class
    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height + canvas.height * 0.1;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 0.4 - 0.2;
        this.speedY = -(Math.random() * 0.5 + 0.1); // Move upwards
        this.alpha = Math.random() * 0.5 + 0.1;
        this.color = Math.random() > 0.3 ? '#b8902c' : '#0284c7'; // Rich Gold or Deep Cyan
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Reset if out of bounds or faded
        if (this.y < 0 || this.x < 0 || this.x > canvas.width) {
          this.reset();
          this.y = canvas.height;
        }
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 4;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.restore();
      }
    }

    const particleCount = Math.min(60, Math.floor((canvas.width * canvas.height) / 25000));
    const particles = Array.from({ length: particleCount }, () => new Particle());

    // Light orbs
    const orbs = [
      { x: 0.2, y: 0.3, radius: 250, color: 'rgba(212, 175, 55, 0.08)', vx: 0.0005, vy: 0.0007 },
      { x: 0.8, y: 0.7, radius: 350, color: 'rgba(14, 165, 233, 0.06)', vx: -0.0006, vy: -0.0005 },
      { x: 0.5, y: 0.5, radius: 300, color: 'rgba(255, 255, 255, 0.4)', vx: 0.0003, vy: -0.0004 }
    ];

    const drawOrbs = (time) => {
      orbs.forEach(orb => {
        // Move orbs in sinus paths
        const currentX = (orb.x + Math.sin(time * orb.vx) * 0.1) * canvas.width;
        const currentY = (orb.y + Math.cos(time * orb.vy) * 0.1) * canvas.height;

        const gradient = ctx.createRadialGradient(
          currentX, currentY, 0,
          currentX, currentY, orb.radius
        );
        gradient.addColorStop(0, orb.color);
        gradient.addColorStop(1, 'rgba(2, 6, 23, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(currentX, currentY, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const render = (time) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      smoothPointer.x += (pointer.x - smoothPointer.x) * 0.055;
      smoothPointer.y += (pointer.y - smoothPointer.y) * 0.055;

      // Draw flowing gradient lights
      drawOrbs(time);

      if (!reduceMotion) {
        const pointerGlow = ctx.createRadialGradient(smoothPointer.x, smoothPointer.y, 0, smoothPointer.x, smoothPointer.y, 190);
        pointerGlow.addColorStop(0, 'rgba(233, 185, 73, 0.095)');
        pointerGlow.addColorStop(0.45, 'rgba(56, 189, 248, 0.035)');
        pointerGlow.addColorStop(1, 'rgba(7, 16, 31, 0)');
        ctx.fillStyle = pointerGlow;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      // Update and draw particles
      particles.forEach(p => {
        p.update();
        p.draw();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('pointermove', handlePointerMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-50 w-full h-full pointer-events-none"
    />
  );
}

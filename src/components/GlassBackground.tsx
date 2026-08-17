"use client";

import React, { useEffect, useRef } from "react";

export default function GlassBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse coordinates for dynamic interaction
    const mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);

    // Fluid background orbs
    const orbs = [
      { x: width * 0.2, y: height * 0.3, radius: 350, color: "rgba(139, 92, 246, 0.18)", vx: 0.4, vy: 0.3 },
      { x: width * 0.8, y: height * 0.2, radius: 400, color: "rgba(6, 182, 212, 0.16)", vx: -0.3, vy: 0.5 },
      { x: width * 0.5, y: height * 0.8, radius: 450, color: "rgba(217, 70, 239, 0.14)", vx: 0.5, vy: -0.4 },
      { x: width * 0.85, y: height * 0.75, radius: 320, color: "rgba(16, 185, 129, 0.12)", vx: -0.4, vy: -0.3 },
    ];

    // Floating glass dust particles
    const particlesCount = 45;
    const particles = Array.from({ length: particlesCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.5 + 0.5,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.6 + 0.2,
      pulse: Math.random() * 0.02,
    }));

    const render = () => {
      // Smooth mouse interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Deep space base tint
      ctx.fillStyle = "#080b14";
      ctx.fillRect(0, 0, width, height);

      // Draw subtle grid mesh
      ctx.strokeStyle = "rgba(255, 255, 255, 0.02)";
      ctx.lineWidth = 1;
      const gridSize = 60;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Render moving ambient fluid gradient orbs
      orbs.forEach((orb, i) => {
        orb.x += orb.vx;
        orb.y += orb.vy;

        // Bounce on edges
        if (orb.x - orb.radius < -100 || orb.x + orb.radius > width + 100) orb.vx *= -1;
        if (orb.y - orb.radius < -100 || orb.y + orb.radius > height + 100) orb.vy *= -1;

        // Parallax influence from mouse
        const parallaxX = (mouse.x - width / 2) * (i + 1) * 0.015;
        const parallaxY = (mouse.y - height / 2) * (i + 1) * 0.015;

        const gradient = ctx.createRadialGradient(
          orb.x + parallaxX,
          orb.y + parallaxY,
          10,
          orb.x + parallaxX,
          orb.y + parallaxY,
          orb.radius
        );
        gradient.addColorStop(0, orb.color);
        gradient.addColorStop(1, "rgba(8, 11, 20, 0)");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(orb.x + parallaxX, orb.y + parallaxY, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Interactive cursor spotlight aura
      const mouseGradient = ctx.createRadialGradient(
        mouse.x,
        mouse.y,
        0,
        mouse.x,
        mouse.y,
        300
      );
      mouseGradient.addColorStop(0, "rgba(139, 92, 246, 0.15)");
      mouseGradient.addColorStop(0.5, "rgba(6, 182, 212, 0.05)");
      mouseGradient.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = mouseGradient;
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 300, 0, Math.PI * 2);
      ctx.fill();

      // Render floating glass dust particles with connections
      particles.forEach((p, idx) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.alpha += Math.sin(Date.now() * 0.002 + idx) * 0.003;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0.1, Math.min(0.8, p.alpha))})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Connect close particles with subtle glass filaments
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            ctx.strokeStyle = `rgba(165, 180, 252, ${0.12 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
      {/* Overlay noise texture effect for organic glass depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),rgba(255,255,255,0))]" />
    </div>
  );
}

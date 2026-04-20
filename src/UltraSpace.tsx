import { useEffect, useRef } from "react";
import "./space.scss";

export default function UltraSpace() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d") as CanvasRenderingContext2D;
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const stars = Array.from({ length: 200 }).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      z: Math.random() * 3 + 1,
      size: Math.random() * 0.6,
    }));

    function drawNebula() {
      const gradient = ctx.createRadialGradient(
        w / 2,
        h / 2,
        0,
        w / 2,
        h / 2,
        w
      );

      gradient.addColorStop(0, "rgba(120, 0, 255, 0.15)");
      gradient.addColorStop(0.5, "rgba(0, 200, 255, 0.08)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
    }

    function animate() {
      ctx.fillStyle = "black";
      ctx.fillRect(0, 0, w, h);

      drawNebula();

      stars.forEach((s) => {
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,200,0,${0.3 + s.z * 0.2})`;
        ctx.arc(s.x, s.y, s.size * s.z, 0, Math.PI * 2);
        ctx.fill();

        s.x += s.z * 0.2;

        if (s.x > w) {
          s.x = 0;
          s.y = Math.random() * h;
        }
      });

      requestAnimationFrame(animate);
    }

    animate();

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return <canvas ref={canvasRef} className="space" />;
}
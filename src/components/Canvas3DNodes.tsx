import React, { useEffect, useRef } from "react";

export const Canvas3DNodes: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    // 3D Grid Wave configuration
    const cols = 22;
    const rows = 22;
    const spacingX = 65;
    const spacingZ = 65;
    
    let time = 0;
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    
    // Default camera angles: pitched top-down perspective
    const angleX = 0.85; 
    const angleY = 0.45; 
    
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left - width / 2;
      const my = e.clientY - rect.top - height / 2;
      // Normalizing to -1 to 1 bounds
      mouse.targetX = mx / (width / 2 || 1);
      mouse.targetY = my / (height / 2 || 1);
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);

    const focalLength = 380;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Deep, immersive radial gradient background in Royal Red / Burgundy
      const bgGrad = ctx.createRadialGradient(
        width / 2,
        height / 2,
        20,
        width / 2,
        height / 2,
        Math.max(width, height) * 0.85
      );
      bgGrad.addColorStop(0, "rgba(75, 7, 18, 0.5)");
      bgGrad.addColorStop(0.5, "rgba(42, 4, 10, 0.25)");
      bgGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Interpolate mouse smoothly for organic fluid movement
      mouse.x += (mouse.targetX - mouse.x) * 0.04;
      mouse.y += (mouse.targetY - mouse.y) * 0.04;

      // Adjust viewing angle based on mouse parallax coordinates
      const currentAngleX = angleX + mouse.y * 0.18;
      const currentAngleY = angleY + mouse.x * 0.28 + time * 0.012; // slow passive rotation

      time += 0.012;

      // Project 3D vector coordinates to 2D Screen dimensions with Perspective scaling
      const project = (x: number, y: number, z: number) => {
        // Rotate in Y plane (Pitch)
        const cosY = Math.cos(currentAngleY);
        const sinY = Math.sin(currentAngleY);
        const x1 = x * cosY - z * sinY;
        const z1 = z * cosY + x * sinY;

        // Rotate in X plane (Yaw)
        const cosX = Math.cos(currentAngleX);
        const sinX = Math.sin(currentAngleX);
        const y2 = y * cosX - z1 * sinX;
        const z2 = z1 * cosX + y * sinX;

        // Apply camera distance offset
        const zDistance = z2 + 580;
        const scale = focalLength / (zDistance || 1);
        const screenX = width / 2 + x1 * scale;
        const screenY = height / 2 + y2 * scale;

        return { x: screenX, y: screenY, scale, depth: zDistance };
      };

      // Construct dynamic coordinate matrix array
      type GridNode = { x: number; y: number; scale: number; depth: number; color: string };
      const points2D: GridNode[][] = [];

      for (let r = 0; r < rows; r++) {
        points2D[r] = [];
        for (let c = 0; c < cols; c++) {
          const x = (c - cols / 2) * spacingX;
          const z = (r - rows / 2) * spacingZ;

          // Double wave ripple calculations (superposition equation)
          const originDist = Math.sqrt(x * x + z * z) * 0.004;
          const wave1 = Math.sin(originDist - time * 1.8) * 48;
          const wave2 = Math.cos(c * 0.25 - time) * Math.sin(r * 0.25 - time * 0.8) * 18;

          // Calculate interactive force ripple centered round mouse pointer
          const mGridX = mouse.x * (cols * spacingX) * 0.45;
          const mGridZ = mouse.y * (rows * spacingZ) * 0.45;
          const dx = x - mGridX;
          const dz = z - mGridZ;
          const distToMouse = Math.sqrt(dx * dx + dz * dz);
          const mouseRipple = Math.exp(-distToMouse * 0.0055) * Math.sin(distToMouse * 0.025 - time * 3.5) * 45;

          const y = wave1 + wave2 + mouseRipple;

          // Height-based colors combining royal gold-amber (#c8922a) and royal crimson-ruby (#dc2626)
          const normY = (y + 60) / 120; // normalized range 0 - 1
          const goldAlpha = Math.max(0, Math.min(1, normY));
          const redAlpha = 1 - goldAlpha;

          const rCol = Math.floor(220 * goldAlpha + 225 * redAlpha);
          const gCol = Math.floor(155 * goldAlpha + 28 * redAlpha);
          const bCol = Math.floor(45 * goldAlpha + 45 * redAlpha);

          const proj = project(x, y, z);

          points2D[r][c] = {
            x: proj.x,
            y: proj.y,
            scale: proj.scale,
            depth: proj.depth,
            color: `rgba(${rCol}, ${gCol}, ${bCol}, `
          };
        }
      }

      // Draw horizontal spline connector gridlines
      ctx.lineWidth = 0.75;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols - 1; c++) {
          const p1 = points2D[r][c];
          const p2 = points2D[r][c + 1];

          if (p1.depth < 120 || p2.depth < 120) continue;

          // Opacity decreases based on Z depth bounds to render focus depth parameters
          const depthOpacity = Math.max(0, Math.min(0.25, (900 - p1.depth) / 900));
          ctx.beginPath();
          ctx.strokeStyle = `${p1.color}${depthOpacity})`;
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }

      // Draw vertical spline connector gridlines
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows - 1; r++) {
          const p1 = points2D[r][c];
          const p2 = points2D[r + 1][c];

          if (p1.depth < 120 || p2.depth < 120) continue;

          const depthOpacity = Math.max(0, Math.min(0.25, (900 - p1.depth) / 900));
          ctx.beginPath();
          ctx.strokeStyle = `${p1.color}${depthOpacity})`;
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }

      // Render star glowing grid points
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const p = points2D[r][c];
          if (p.depth < 120) continue;

          const size = Math.max(0.65, p.scale * 3.2);
          const opacity = Math.max(0, Math.min(0.85, (950 - p.depth) / 800));

          ctx.beginPath();
          ctx.fillStyle = `${p.color}${opacity})`;
          ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
          ctx.fill();

          // Highlight higher spikes with concentric ring flares to enhance spatial fidelity
          if (size > 2.8) {
            ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.16})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.arc(p.x, p.y, size + 3, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full block pointer-events-none z-0"
    />
  );
};

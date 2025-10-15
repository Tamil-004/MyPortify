import React, { useEffect, useRef } from "react";

const GreenWaves = () => {
  const canvasRef = useRef(null);
  const mouse = { x: 0, y: 0 };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const setCanvasSize = () => {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    };
    setCanvasSize();

    let width = canvas.width;
    let height = canvas.height;

    const waveCount = 5;
    const waves = [];

    for (let i = 0; i < waveCount; i++) {
      waves.push({
        y: height / 2 + i * 20,
        amplitude: 20 + i * 5,
        wavelength: 100 + i * 50,
        speed: 0.02 + i * 0.01,
        phase: 0,
      });
    }

    const handleResize = () => {
      setCanvasSize();
      width = canvas.width;
      height = canvas.height;
      waves.forEach((wave, index) => {
        wave.y = height / 2 + index * 20;
      });
    };
    window.addEventListener("resize", handleResize);

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    window.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      waves.forEach((wave, index) => {
        wave.phase += wave.speed;

        ctx.beginPath();
        ctx.moveTo(0, height);

        for (let x = 0; x <= width; x += 10) {
          const y =
            wave.y +
            Math.sin(x / wave.wavelength + wave.phase) *
              wave.amplitude *
              (0.5 + mouse.y / height);
          ctx.lineTo(x, y);
        }

        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = `rgba(0, 255, 100, ${0.05 + index * 0.05})`;
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10"
    />
  );
};

export default GreenWaves;

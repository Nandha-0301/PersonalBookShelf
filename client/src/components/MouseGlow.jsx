import React, { useEffect, useRef } from 'react';

const MouseGlow = () => {
  const glowRef = useRef(null);

  useEffect(() => {
    const size = 240;
    let raf = 0;
    let x = -size;
    let y = -size;

    const update = () => {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${x - size / 2}px, ${y - size / 2}px, 0)`;
      }
      raf = 0;
    };

    const handleMove = (event) => {
      x = event.clientX;
      y = event.clientY;
      if (!raf) {
        raf = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMove);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 hidden md:block" aria-hidden="true">
      <div
        ref={glowRef}
        className="absolute h-60 w-60 rounded-full bg-gradient-to-tr from-blue-400/40 via-fuchsia-400/30 to-emerald-400/30 blur-3xl"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_45%)] dark:bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.08),transparent_45%)]" />
    </div>
  );
};

export default MouseGlow;

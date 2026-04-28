"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { SectionHeader } from "@/components/SectionHeader/SectionHeader";

/* ─── CSS Variables injected once ────────────────────────────────────────── */
const THEME_VARS = `
  :root {
    --section-bg: #f8faff;
    --card-bg: rgba(255,255,255,0.92);
    --card-border: rgba(0,85,229,0.10);
    --card-shadow: 0 4px 30px rgba(0,85,229,0.06), 0 1px 6px rgba(0,0,0,0.04);
    --card-shadow-hover: 0 24px 64px rgba(0,85,229,0.18), 0 6px 20px rgba(0,0,0,0.07);
    --spotlight-color: rgba(0,85,229,0.08);
    --shimmer-a: rgba(0,85,229,0.055);
    --shimmer-b: rgba(59,130,246,0.035);
    --card-text: #3a3a5c;
    --card-name: #0d0d1f;
    --card-role: rgba(13,13,31,0.42);
    --quote-color: rgba(0,85,229,0.07);
    --divider: rgba(0,85,229,0.08);
  }
  .dark {
    --section-bg: #0d0d1f;
    --card-bg: rgba(17,17,42,0.88);
    --card-border: rgba(255,255,255,0.07);
    --card-shadow: 0 4px 30px rgba(0,0,0,0.45), 0 1px 6px rgba(0,0,0,0.28);
    --card-shadow-hover: 0 24px 64px rgba(0,85,229,0.28), 0 6px 20px rgba(0,0,0,0.38);
    --spotlight-color: rgba(0,85,229,0.14);
    --shimmer-a: rgba(80,130,255,0.09);
    --shimmer-b: rgba(59,130,246,0.05);
    --card-text: rgba(255,255,255,0.68);
    --card-name: #ffffff;
    --card-role: rgba(255,255,255,0.36);
    --quote-color: rgba(80,130,255,0.10);
    --divider: rgba(255,255,255,0.07);
  }
`;

/* ─── Canvas Particle Background ─────────────────────────────────────────── */
function ParticleCanvas({ dark }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: 48 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.3,
      dx: (Math.random() - 0.5) * 0.22,
      dy: (Math.random() - 0.5) * 0.22,
      opacity: Math.random() * 0.45 + 0.1,
    }));

    const draw = () => {
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      particles.forEach((p) => {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = dark
          ? `rgba(80,130,255,${p.opacity})`
          : `rgba(0,85,229,${p.opacity * 0.5})`;
        ctx.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            const alpha = (1 - dist / 100) * (dark ? 0.06 : 0.04);
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = dark
              ? `rgba(100,160,255,${alpha})`
              : `rgba(0,85,229,${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [dark]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}

/* ─── 3D Tilt Card ────────────────────────────────────────────────────────── */
function TiltCard({ t, index }) {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [spotX, setSpotX] = useState(50);
  const [spotY, setSpotY] = useState(50);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springCfg = { stiffness: 220, damping: 22, mass: 0.55 };
  const rotateX = useSpring(
    useTransform(rawY, [-0.5, 0.5], [13, -13]),
    springCfg
  );
  const rotateY = useSpring(
    useTransform(rawX, [-0.5, 0.5], [-13, 13]),
    springCfg
  );

  const handleMouseMove = useCallback(
    (e) => {
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      rawX.set(x);
      rawY.set(y);
      setSpotX(((e.clientX - rect.left) / rect.width) * 100);
      setSpotY(((e.clientY - rect.top) / rect.height) * 100);
    },
    [rawX, rawY]
  );

  const handleMouseLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
    setHovered(false);
  }, [rawX, rawY]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.14,
        duration: 0.72,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: 900 }}
      className="flex-1 min-w-[280px] max-w-[360px]"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          background: "var(--card-bg)",
          border: "1px solid var(--card-border)",
          boxShadow: hovered
            ? "var(--card-shadow-hover)"
            : "var(--card-shadow)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          transition: "box-shadow 0.35s ease",
        }}
        className="relative rounded-2xl p-7 flex flex-col h-full overflow-hidden cursor-default"
      >
        {/* Cursor spotlight */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none z-0 transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(240px circle at ${spotX}% ${spotY}%, var(--spotlight-color), transparent 70%)`,
          }}
        />

        {/* Gradient shimmer overlay */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none z-0 transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background:
              "linear-gradient(135deg, var(--shimmer-a) 0%, transparent 55%, var(--shimmer-b) 100%)",
          }}
        />

        {/* Decorative quote glyph */}
        <div
          className="absolute top-3 right-5 text-[6rem] font-serif leading-none pointer-events-none z-0 select-none"
          style={{ color: "var(--quote-color)" }}
          aria-hidden
        >
          "
        </div>

        {/* Stars */}
        <div className="flex gap-[3px] mb-5 relative z-10">
          {[...Array(t.rating || 5)].map((_, i) => (
            <motion.svg
              key={i}
              initial={{ scale: 0, rotate: -15, opacity: 0 }}
              whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.14 + i * 0.07,
                type: "spring",
                stiffness: 380,
              }}
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="#f59e0b"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </motion.svg>
          ))}
        </div>

        {/* Quote text */}
        <p
          className="text-sm leading-relaxed mb-7 flex-grow italic relative z-10"
          style={{ color: "var(--card-text)" }}
        >
          "{t.content}"
        </p>

        {/* Divider */}
        <div
          className="w-full h-px mb-5 relative z-10"
          style={{ background: "var(--divider)" }}
        />

        {/* Author row */}
        <div className="flex items-center gap-3 relative z-10">
          {/* Avatar — lifted with translateZ for depth */}
          <div
            className="w-11 h-11 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold text-base"
            style={{
              background: "linear-gradient(135deg, #0055e5 0%, #3b82f6 100%)",
              boxShadow: hovered
                ? "0 0 20px rgba(0,85,229,0.6)"
                : "0 0 8px rgba(0,85,229,0.3)",
              transform: "translateZ(28px)",
              transition: "box-shadow 0.3s ease",
            }}
          >
            {t.client_name.charAt(0)}
          </div>
          <div>
            <div
              className="font-semibold text-sm leading-tight"
              style={{ color: "var(--card-name)" }}
            >
              {t.client_name}
            </div>
            <div
              className="text-[0.58rem] uppercase tracking-widest mt-0.5"
              style={{ color: "var(--card-role)" }}
            >
              {t.client_role} · {t.company}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Section ─────────────────────────────────────────────────────────────── */
export function TestimonialsSection({ testimonials }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const check = () =>
      setDark(document.documentElement.classList.contains("dark"));
    check();
    const obs = new MutationObserver(check);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => obs.disconnect();
  }, []);

  const avg = (
    testimonials.reduce((s, t) => s + (t.rating || 5), 0) / testimonials.length
  ).toFixed(1);

  return (
    <section
      className="relative py-28 px-6 md:px-10 overflow-hidden"
      style={{ background: "var(--section-bg)" }}
    >
      <style>{THEME_VARS}</style>

      {/* Particle canvas */}
      <ParticleCanvas dark={dark} />

      {/* Ambient glow blobs */}
      <div
        className="absolute top-10 left-1/3 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{
          background: dark
            ? "radial-gradient(circle, rgba(0,85,229,0.07) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(0,85,229,0.045) 0%, transparent 70%)",
          filter: "blur(64px)",
        }}
      />
      <div
        className="absolute bottom-10 right-1/4 w-[420px] h-[420px] rounded-full pointer-events-none"
        style={{
          background: dark
            ? "radial-gradient(circle, rgba(59,130,246,0.07) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(59,130,246,0.04) 0%, transparent 70%)",
          filter: "blur(64px)",
        }}
      />

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[1080px] mx-auto text-center mb-16 relative z-10"
      >
        <SectionHeader label="Testimonials" title="Trusted By Organizations" />
      </motion.div>

      {/* Cards grid */}
      <div className="relative z-10 max-w-[1080px] mx-auto flex flex-wrap justify-center gap-6">
        {testimonials.map((t, i) => (
          <TiltCard key={i} t={t} index={i} />
        ))}
      </div>

      {/* Verified badge */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.55 }}
        className="relative z-10 flex justify-center mt-14"
      >
        <div
          className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-[0.62rem] tracking-widest uppercase font-medium"
          style={{
            background: "var(--card-bg)",
            border: "1px solid var(--card-border)",
            color: "var(--card-role)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
          }}
        >
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          {testimonials.length} verified reviews · avg {avg} rating
        </div>
      </motion.div>
    </section>
  );
}
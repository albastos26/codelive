import { motion, useInView, AnimatePresence, useMotionValue, useTransform, useSpring } from "motion/react";
import { useRef, useState, useEffect, useCallback } from "react";
import { useTheme } from "@/context/ThemeContext";
import { ArrowRight, Sparkles, Zap } from "lucide-react";
import { productsData } from "@/data/productsData";
import { ProductModal } from "@/components/ProductModal/ProductModal";

const COLORS = ["#0055e5", "#5b4ac9", "#00a8c8", "#0055e5"];

/* ── Canvas Particle Field ──────────────────────────────────────────────────── */
function ParticleField({ dark }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const particlesRef = useRef([]);
  const mouseRef = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = canvas.offsetWidth;
    let h = canvas.offsetHeight;
    canvas.width = w;
    canvas.height = h;

    const COUNT = 80;
    particlesRef.current = Array.from({ length: COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: 1 + Math.random() * 2,
      color: ["#0055e5", "#5b4ac9", "#00a8c8"][Math.floor(Math.random() * 3)],
      opacity: 0.2 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
    }));

    const onResize = () => {
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w;
      canvas.height = h;
    };
    const onMouse = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onLeave = () => { mouseRef.current = { x: -9999, y: -9999 }; };
    window.addEventListener("resize", onResize);
    canvas.addEventListener("mousemove", onMouse);
    canvas.addEventListener("mouseleave", onLeave);

    let frame = 0;
    const draw = () => {
      animRef.current = requestAnimationFrame(draw);
      frame++;
      ctx.clearRect(0, 0, w, h);
      const t = frame * 0.01;
      const particles = particlesRef.current;

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            const alpha = (1 - dist / 100) * (dark ? 0.15 : 0.08);
            ctx.strokeStyle = `rgba(0,85,229,${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // Draw & move particles
      particles.forEach((p) => {
        // Mouse repulsion
        const dx = p.x - mouseRef.current.x;
        const dy = p.y - mouseRef.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 80) {
          const force = (80 - dist) / 80;
          p.vx += (dx / dist) * force * 0.3;
          p.vy += (dy / dist) * force * 0.3;
        }

        // Damping
        p.vx *= 0.98;
        p.vy *= 0.98;
        p.x += p.vx;
        p.y += p.vy;

        // Bounce
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        p.x = Math.max(0, Math.min(w, p.x));
        p.y = Math.max(0, Math.min(h, p.y));

        // Pulse
        const pulse = 0.5 + 0.5 * Math.sin(t * 2 + p.phase);
        const alpha = p.opacity * pulse * (dark ? 1 : 0.6);
        const r = p.r * (0.8 + 0.4 * pulse);

        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.round(alpha * 255).toString(16).padStart(2, "0");
        ctx.fill();

        // Glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 3, 0, Math.PI * 2);
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3);
        grad.addColorStop(0, p.color + "30");
        grad.addColorStop(1, "transparent");
        ctx.fillStyle = grad;
        ctx.fill();
      });
    };

    draw();
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", onResize);
    };
  }, [dark]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: dark ? 1 : 0.5 }}
    />
  );
}

/* ── Floating orbs ──────────────────────────────────────────────────────────── */
function FloatingOrbs({ dark }) {
  const orbs = [
    { w: 400, h: 400, top: "-5%", left: "-8%", color: "rgba(0,85,229,0.09)", dur: 20, dx: [0, 60, -40, 0], dy: [0, -50, 30, 0] },
    { w: 350, h: 350, bottom: "0%", right: "-5%", color: "rgba(91,74,201,0.09)", dur: 26, dx: [0, -50, 30, 0], dy: [0, 40, -50, 0], delay: 6 },
    { w: 250, h: 250, top: "40%", left: "40%", color: "rgba(0,168,200,0.06)", dur: 32, dx: [0, 30, -20, 0], dy: [0, -30, 40, 0], delay: 12 },
  ];
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {orbs.map((o, i) => (
        <motion.div
          key={i}
          animate={{ x: o.dx, y: o.dy }}
          transition={{ duration: o.dur, repeat: Infinity, ease: "easeInOut", delay: o.delay || 0 }}
          className="absolute rounded-full"
          style={{ width: o.w, height: o.h, top: o.top, bottom: o.bottom, left: o.left, right: o.right, background: `radial-gradient(circle, ${o.color} 0%, transparent 70%)`, filter: "blur(40px)" }}
        />
      ))}
    </div>
  );
}

/* ── Scanning beam ──────────────────────────────────────────────────────────── */
function ScanBeam({ dark }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        animate={{ y: ["-5%", "105%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear", repeatDelay: 4 }}
        className="absolute left-0 right-0 h-[2px]"
        style={{ background: `linear-gradient(90deg, transparent, ${dark ? "rgba(0,85,229,0.4)" : "rgba(0,85,229,0.15)"}, rgba(0,168,200,0.3), transparent)`, boxShadow: dark ? "0 0 20px rgba(0,85,229,0.3)" : "none" }}
      />
    </div>
  );
}

/* ── 3D tilt card wrapper ───────────────────────────────────────────────────── */
function TiltCard({ children, className = "" }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotX = useTransform(y, [-60, 60], [6, -6]);
  const rotY = useTransform(x, [-60, 60], [-6, 6]);
  const sRotX = useSpring(rotX, { stiffness: 180, damping: 22 });
  const sRotY = useSpring(rotY, { stiffness: 180, damping: 22 });

  const onMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };
  const onLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: sRotX, rotateY: sRotY, transformStyle: "preserve-3d", perspective: 900 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Sparkle burst on hover ─────────────────────────────────────────────────── */
function SparkBurst({ color }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileHover={{ opacity: 1 }}
      className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl"
    >
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0, x: "50%", y: "50%" }}
          whileHover={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            x: `${50 + 40 * Math.cos((i / 6) * Math.PI * 2)}%`,
            y: `${50 + 40 * Math.sin((i / 6) * Math.PI * 2)}%`,
          }}
          transition={{ duration: 0.8, delay: i * 0.08, repeat: Infinity, repeatDelay: 1.5 }}
          className="absolute w-1.5 h-1.5 rounded-full"
          style={{ background: color, boxShadow: `0 0 6px ${color}` }}
        />
      ))}
    </motion.div>
  );
}

/* ── Product card ───────────────────────────────────────────────────────────── */
function ProductCard({ prod, index, onOpen, dark, color }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const Icon = prod.icon;
  const isComingSoon = prod.status.toLowerCase().includes("coming");

  return (
    <TiltCard>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 60, scale: 0.9 }}
        animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{ delay: index * 0.13, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -10 }}
        onClick={() => onOpen(prod)}
        className="group relative rounded-3xl cursor-pointer overflow-hidden"
        style={{ boxShadow: dark ? "0 4px 30px rgba(0,0,0,0.4)" : "0 4px 30px rgba(0,85,229,0.08)", transformStyle: "preserve-3d" }}
      >
        {/* Spark burst */}
        <SparkBurst color={color} />

        {/* Animated gradient border */}
        <motion.div
          className="absolute -inset-[1px] rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: `linear-gradient(135deg, ${color}, #5b4ac9, #00a8c8, ${color})`, backgroundSize: "300% 300%", animation: "gradBorder 3s ease infinite", zIndex: 0 }}
        />

        <div className="relative z-10 rounded-3xl flex flex-col h-full overflow-hidden" style={{ background: dark ? "#0d0d1f" : "#ffffff", minHeight: "300px" }}>
          {/* Top color band that expands on hover */}
          <motion.div
            className="absolute top-0 left-0 right-0"
            initial={{ height: 3 }}
            whileHover={{ height: 6 }}
            transition={{ duration: 0.3 }}
            style={{ background: `linear-gradient(90deg, ${color}, #5b4ac9, #00a8c8)`, opacity: 0.8 }}
          />

          {/* Coming soon ribbon */}
          {isComingSoon && (
            <div className="absolute top-5 right-[-28px] rotate-45 px-10 py-1 text-[0.48rem] font-space-mono uppercase tracking-widest font-bold text-white z-20 overflow-hidden" style={{ background: color }}>
              Soon
            </div>
          )}

          <div className="p-7 flex flex-col flex-grow">
            {/* Icon with rotating ring and pulse */}
            <div className="relative mb-6 self-start w-14 h-14">
              {/* Pulsing glow */}
              <motion.div
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: index * 0.3 }}
                className="absolute inset-0 rounded-2xl"
                style={{ background: `${color}40`, filter: "blur(6px)" }}
              />
              {/* Rotating ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: `conic-gradient(from 0deg, ${color}, transparent, ${color})`, borderRadius: "14px", padding: "1px" }}
              >
                <div className="w-full h-full rounded-2xl" style={{ background: dark ? "#0d0d1f" : "#ffffff" }} />
              </motion.div>
              <div className="relative w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: `${color}12`, border: `1px solid ${color}25` }}>
                <motion.div whileHover={{ rotate: [0, -10, 10, 0], scale: 1.15 }} transition={{ duration: 0.5 }}>
                  <Icon size={24} style={{ color }} />
                </motion.div>
              </div>
            </div>

            {/* Animated badge */}
            <motion.div
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 mb-4 self-start"
              style={{ background: `${color}0e`, border: `1px solid ${color}22` }}
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                animate={{ scale: [1, 1.6, 1], opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                className="w-1 h-1 rounded-full"
                style={{ background: color }}
              />
              <span className="font-space-mono text-[0.5rem] uppercase tracking-widest font-bold" style={{ color }}>{prod.badge}</span>
            </motion.div>

            <h3
              className="font-black text-base leading-snug mb-3 transition-colors duration-300"
              style={{ color: dark ? "#ffffff" : "#0d0d1f" }}
            >
              {prod.name}
            </h3>

            <p className="text-xs leading-relaxed mb-5 flex-grow" style={{ color: dark ? "rgba(255,255,255,0.5)" : "#3a3a5c" }}>
              {prod.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              {prod.tags.slice(0, 3).map((tag, j) => (
                <motion.span
                  key={j}
                  whileHover={{ scale: 1.08, y: -1 }}
                  className="font-space-mono text-[0.5rem] rounded-full px-2.5 py-1 cursor-default"
                  style={{ color, background: `${color}0e`, border: `1px solid ${color}20` }}
                >
                  {tag}
                </motion.span>
              ))}
            </div>

            {/* CTA row */}
            <div className="flex items-center justify-between mt-auto">
              <div className="flex items-center gap-2 group/btn">
                <span className="font-space-mono text-[0.58rem] uppercase tracking-wider font-bold" style={{ color }}>
                  {isComingSoon ? "Learn More" : "View Details"}
                </span>
                <motion.div
                  className="w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ background: `${color}15` }}
                  whileHover={{ scale: 1.2, x: 4 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <ArrowRight size={10} style={{ color }} />
                </motion.div>
              </div>
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="font-space-mono text-[0.48rem] uppercase tracking-wider px-2 py-1 rounded-full"
                style={{
                  color: isComingSoon ? "#00a8c8" : "#22c55e",
                  background: isComingSoon ? "rgba(0,168,200,0.1)" : "rgba(34,197,94,0.1)",
                  border: `1px solid ${isComingSoon ? "rgba(0,168,200,0.25)" : "rgba(34,197,94,0.25)"}`,
                }}
              >
                {prod.status}
              </motion.span>
            </div>
          </div>
        </div>
      </motion.div>
    </TiltCard>
  );
}

/* ── Animated counter ───────────────────────────────────────────────────────── */
function Counter({ to, suffix = "" }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / 2000, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(ease * to));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, to]);
  return <span ref={ref}>{val}{suffix}</span>;
}

/* ── Main section ───────────────────────────────────────────────────────────── */
export function ProductsSection() {
  const { theme } = useTheme();
  const dark = theme === "dark";
  const [selected, setSelected] = useState(null);
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-80px" });

  return (
    <>
      <section
        id="products"
        className="relative py-28 px-6 md:px-10 overflow-hidden"
        style={{ background: dark ? "#0d0d1f" : "#ffffff" }}
      >
        {/* Layers */}
        <FloatingOrbs dark={dark} />
        <ParticleField dark={dark} />
        <ScanBeam dark={dark} />

        {/* Subtle grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: `linear-gradient(${dark ? "rgba(0,85,229,0.04)" : "rgba(0,85,229,0.025)"} 1px, transparent 1px), linear-gradient(90deg, ${dark ? "rgba(0,85,229,0.04)" : "rgba(0,85,229,0.025)"} 1px, transparent 1px)`, backgroundSize: "56px 56px" }}
        />

        <div className="max-w-[1080px] mx-auto relative z-10">

          {/* Section label */}
          <motion.div
            ref={titleRef}
            initial={{ opacity: 0, x: -20 }}
            animate={titleInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-16"
          >
            <motion.div initial={{ scaleX: 0 }} animate={titleInView ? { scaleX: 1 } : {}} transition={{ duration: 0.7, delay: 0.2 }} className="h-px w-12 bg-gradient-to-r from-[#0055e5] to-[#00a8c8]" style={{ transformOrigin: "left" }} />
            <span className="font-space-mono text-[0.62rem] text-[#0055e5] uppercase tracking-[0.22em]">Our Software Products</span>
            <motion.div initial={{ scaleX: 0 }} animate={titleInView ? { scaleX: 1 } : {}} transition={{ duration: 0.7, delay: 0.4 }} className="h-px flex-1 bg-gradient-to-r from-[#0055e520] to-transparent" style={{ transformOrigin: "left" }} />
          </motion.div>

          {/* Title + subtitle */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <div>
              <div className="overflow-hidden mb-2">
                <motion.h2
                  initial={{ y: 70, opacity: 0 }}
                  animate={titleInView ? { y: 0, opacity: 1 } : {}}
                  transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="font-black text-4xl md:text-5xl tracking-tight leading-[1.05]"
                  style={{ color: dark ? "#ffffff" : "#0d0d1f" }}
                >
                  Ready-Made Systems
                </motion.h2>
              </div>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={titleInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.7 }}
                className="text-base leading-relaxed max-w-[480px]"
                style={{ color: dark ? "rgba(255,255,255,0.5)" : "#3a3a5c" }}
              >
                Deploy in weeks, not months. Battle-tested platforms built for African organisations that are ready to go, and built to grow.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={titleInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 flex-shrink-0"
              style={{ background: dark ? "rgba(0,85,229,0.1)" : "rgba(0,85,229,0.06)", border: "1px solid rgba(0,85,229,0.2)" }}
            >
              <motion.div animate={{ rotate: [0, 20, -20, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
                <Sparkles size={12} style={{ color: "#0055e5" }} />
              </motion.div>
              <span className="font-space-mono text-[0.58rem] text-[#0055e5] uppercase tracking-widest">All products include support</span>
            </motion.div>
          </div>

          {/* Cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
            {productsData.map((prod, i) => (
              <ProductCard
                key={prod.id}
                prod={prod}
                index={i}
                onOpen={setSelected}
                dark={dark}
                color={COLORS[i % COLORS.length]}
              />
            ))}
          </div>

          {/* Bottom CTA bar */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="relative rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden"
            style={{ background: dark ? "rgba(0,85,229,0.07)" : "rgba(0,85,229,0.04)", border: `1px solid ${dark ? "rgba(0,85,229,0.2)" : "rgba(0,85,229,0.12)"}` }}
          >
            {/* Animated glow inside bar */}
            <motion.div
              animate={{ x: [0, 40, -20, 0], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-0 top-0 bottom-0 w-64 pointer-events-none"
              style={{ background: "radial-gradient(circle, rgba(0,85,229,0.15) 0%, transparent 70%)", filter: "blur(20px)" }}
            />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-1">
                <Zap size={14} style={{ color: "#0055e5" }} />
                <h4 className="font-black text-lg" style={{ color: dark ? "#ffffff" : "#0d0d1f" }}>
                  Need something more specific?
                </h4>
              </div>
              <p className="text-sm" style={{ color: dark ? "rgba(255,255,255,0.5)" : "#3a3a5c" }}>
                We also build fully custom software from scratch that are tailored exactly to your needs.
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 8px 32px rgba(0,85,229,0.45)" }}
              whileTap={{ scale: 0.97 }}
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="relative z-10 flex-shrink-0 flex items-center gap-2 px-7 py-3.5 rounded-full text-white font-space-mono text-[0.65rem] uppercase tracking-wider font-bold transition-all overflow-hidden group"
              style={{ background: "linear-gradient(135deg, #0055e5, #5b4ac9)", boxShadow: "0 4px 20px rgba(0,85,229,0.35)" }}
            >
              {/* Shimmer */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.15) 50%, transparent 70%)", backgroundSize: "200% 100%", animation: "shimmer 1.5s infinite" }} />
              <span className="relative z-10">Discuss Custom Build</span>
              <ArrowRight size={13} className="relative z-10" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <ProductModal
            key={selected.id}
            product={selected}
            onClose={() => setSelected(null)}
            dark={dark}
          />
        )}
      </AnimatePresence>

      <style>{`
        @keyframes gradBorder {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </>
  );
}
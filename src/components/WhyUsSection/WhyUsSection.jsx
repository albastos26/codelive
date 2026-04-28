import { motion, useInView, useMotionValue, useTransform, useSpring, AnimatePresence } from "motion/react";
import { useRef, useEffect, useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import { Shield, Zap, Layers, Globe, ChevronRight, TrendingUp, Star } from "lucide-react";

/* ─── WebGL Shader Background ──────────────────────────────────────────────── */
function ShaderCanvas({ dark }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl");
    if (!gl) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    const vs = `
      attribute vec2 a_pos;
      void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
    `;
    const fs = `
      precision mediump float;
      uniform float u_time;
      uniform vec2 u_res;
      uniform float u_dark;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        vec2 u = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), u.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y);
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / u_res;
        vec2 p = uv * 3.0;
        float t = u_time * 0.25;

        float n1 = noise(p + t);
        float n2 = noise(p * 1.8 - t * 0.6);
        float n3 = noise(p * 3.2 + t * 0.4);
        float n = n1 * 0.5 + n2 * 0.3 + n3 * 0.2;

        vec3 c1 = vec3(0.0, 0.33, 0.9);
        vec3 c2 = vec3(0.36, 0.29, 0.79);
        vec3 c3 = vec3(0.0, 0.66, 0.79);
        vec3 col = mix(mix(c1, c2, n1), c3, n2 * 0.4);

        float alpha = n * (u_dark > 0.5 ? 0.08 : 0.04);
        gl_FragColor = vec4(col, alpha);
      }
    `;

    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uDark = gl.getUniformLocation(prog, "u_dark");

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    let t = 0;
    const draw = () => {
      animRef.current = requestAnimationFrame(draw);
      t += 0.016;
      gl.uniform1f(uTime, t);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uDark, dark ? 1.0 : 0.0);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    draw();
    return () => { cancelAnimationFrame(animRef.current); window.removeEventListener("resize", resize); };
  }, [dark]);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

/* ─── Animated Particle Ring ────────────────────────────────────────────────── */
function ParticleRing({ count = 12, radius = 80, color = "#0055e5", speed = 20 }) {
  return (
    <div className="relative" style={{ width: radius * 2, height: radius * 2 }}>
      {Array.from({ length: count }).map((_, i) => {
        const angle = (i / count) * Math.PI * 2;
        const x = radius + Math.cos(angle) * radius * 0.85;
        const y = radius + Math.sin(angle) * radius * 0.85;
        return (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{ width: 3, height: 3, left: x, top: y, background: color }}
            animate={{ opacity: [0.1, 1, 0.1], scale: [0.5, 1.5, 0.5] }}
            transition={{ duration: 2, delay: (i / count) * 2, repeat: Infinity, ease: "easeInOut" }}
          />
        );
      })}
    </div>
  );
}

/* ─── Morphing Number ────────────────────────────────────────────────────────── */
function MorphNumber({ value, color }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState("0");
  useEffect(() => {
    if (!inView) return;
    const num = parseFloat(value);
    const suffix = value.replace(/[\d.]/g, "");
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 1800, 1);
      const ease = 1 - Math.pow(1 - p, 4);
      setDisplay((ease * num).toFixed(num % 1 !== 0 ? 1 : 0) + suffix);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, value]);
  return (
    <span ref={ref} className="font-black tabular-nums" style={{ color }}>
      {display}
    </span>
  );
}

/* ─── Animated Progress Bar ──────────────────────────────────────────────────── */
function GlowBar({ pct, color, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const numeric = parseFloat(pct);
  return (
    <div ref={ref} className="relative h-2 rounded-full overflow-hidden" style={{ background: "rgba(0,85,229,0.08)" }}>
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        animate={inView ? { width: `${numeric}%`, opacity: 1 } : {}}
        transition={{ duration: 1.6, delay, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-y-0 left-0 rounded-full"
        style={{ background: `linear-gradient(90deg, ${color}, #5b4ac9, #00a8c8)` }}
      >
        {/* Shimmer sweep */}
        <motion.div
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 2, delay: delay + 1.2, repeat: Infinity, repeatDelay: 3 }}
          className="absolute inset-0"
          style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)" }}
        />
      </motion.div>
      {/* Glow tip */}
      <motion.div
        initial={{ left: "0%", opacity: 0 }}
        animate={inView ? { left: `${numeric - 1}%`, opacity: 1 } : {}}
        transition={{ duration: 1.6, delay, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full"
        style={{ background: color, boxShadow: `0 0 8px ${color}, 0 0 16px ${color}60` }}
      />
    </div>
  );
}

/* ─── 3D Tilt Card ───────────────────────────────────────────────────────────── */
function TiltCard({ children, className = "" }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotX = useTransform(y, [-50, 50], [7, -7]);
  const rotY = useTransform(x, [-50, 50], [-7, 7]);
  const sX = useSpring(rotX, { stiffness: 200, damping: 20 });
  const sY = useSpring(rotY, { stiffness: 200, damping: 20 });
  const onMove = (e) => { const r = ref.current.getBoundingClientRect(); x.set(e.clientX - r.left - r.width / 2); y.set(e.clientY - r.top - r.height / 2); };
  const onLeave = () => { x.set(0); y.set(0); };
  return (
    <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} style={{ rotateX: sX, rotateY: sY, transformStyle: "preserve-3d", perspective: 900 }} className={className}>
      {children}
    </motion.div>
  );
}

/* ─── Reason Card ────────────────────────────────────────────────────────────── */
const ICONS = [Globe, Zap, Layers, Shield];
const CARD_COLORS = ["#0055e5", "#5b4ac9", "#00a8c8", "#0055e5"];

function ReasonCard({ item, index, dark }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [hovered, setHovered] = useState(false);
  const Icon = ICONS[index];
  const color = CARD_COLORS[index];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -50, scale: 0.95 }}
      animate={inView ? { opacity: 1, x: 0, scale: 1 } : {}}
      transition={{ delay: index * 0.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ x: 6 }}
      className="group relative rounded-2xl overflow-hidden cursor-default"
      style={{ boxShadow: hovered ? `0 12px 40px ${color}20` : "none", transition: "box-shadow 0.3s" }}
    >
      {/* Gradient border on hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute -inset-[1px] rounded-2xl pointer-events-none"
            style={{ background: `linear-gradient(135deg, ${color}, #5b4ac9, #00a8c8)`, zIndex: 0 }}
          />
        )}
      </AnimatePresence>

      <div
        className="relative z-10 flex gap-4 items-start p-5 rounded-2xl"
        style={{ background: dark ? "#0d0d1f" : "#ffffff", border: hovered ? "none" : `1px solid ${dark ? "rgba(255,255,255,0.07)" : "rgba(0,85,229,0.08)"}` }}
      >
        {/* Number + icon combo */}
        <div className="flex flex-col items-center gap-2 flex-shrink-0">
          <motion.div
            animate={hovered ? { scale: 1.12, rotate: 8 } : { scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="w-12 h-12 rounded-xl flex items-center justify-center"
            style={{ background: `${color}12`, border: `1px solid ${color}25` }}
          >
            <Icon size={20} style={{ color }} />
          </motion.div>
          <span className="font-space-mono text-[0.5rem] uppercase tracking-widest" style={{ color: dark ? "rgba(255,255,255,0.2)" : "rgba(13,13,31,0.25)" }}>
            {item.num}
          </span>
        </div>

        <div className="flex-1 pt-1">
          <div className="flex items-center gap-2 mb-2">
            <h4 className="font-black text-base leading-tight" style={{ color: dark ? "#ffffff" : "#0d0d1f" }}>
              {item.t}
            </h4>
            <motion.div
              animate={hovered ? { x: 4, opacity: 1 } : { x: 0, opacity: 0 }}
              className="flex-shrink-0"
            >
              <ChevronRight size={14} style={{ color }} />
            </motion.div>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: dark ? "rgba(255,255,255,0.55)" : "#3a3a5c" }}>
            {item.d}
          </p>

          {/* Animated underline on hover */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={hovered ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-3 h-px rounded-full"
            style={{ background: `linear-gradient(90deg, ${color}, transparent)`, transformOrigin: "left" }}
          />
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Main Section ───────────────────────────────────────────────────────────── */
export function WhyUsSection() {
  const { theme } = useTheme();
  const dark = theme === "dark";
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });
  const rightRef = useRef(null);
  const rightInView = useInView(rightRef, { once: true, margin: "-60px" });

  const reasons = [
    { num: "01", t: "Africa-First Engineering", d: "Offline support, low-bandwidth optimization, and local readiness built in from day one." },
    { num: "02", t: "Dual-Track Delivery", d: "Need something custom? We build it. Need it fast? Use a ready product. Or combine both ." },
    { num: "03", t: "Full Lifecycle Support", d: "We handle updates, scaling, troubleshooting, and new features on an ongoing basis. We stay with you." },
    { num: "04", t: "Security & Compliance First", d: "We understand local regulations and build with data security as a core foundation, not an afterthought." },
  ];

  const metrics = [
    { name: "On-time Delivery", pct: "94%", num: "94", color: "#0055e5" },
    { name: "Client Satisfaction", pct: "98%", num: "98", color: "#5b4ac9" },
    { name: "System Uptime", pct: "99.7%", num: "99.7", color: "#00a8c8" },
    { name: "Return Clients", pct: "85%", num: "85", color: "#0055e5" },
  ];

  return (
    <section
      ref={sectionRef}
      id="why"
      className="relative py-28 px-6 md:px-10 overflow-hidden"
      style={{ background: dark ? "#07070f" : "#f4f6ff" }}
    >
      {/* WebGL shader background */}
      <ShaderCanvas dark={dark} />

      {/* Floating orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 50, -30, 0], y: [0, -40, 30, 0], scale: [1, 1.2, 0.9, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(0,85,229,0.1) 0%, transparent 70%)", filter: "blur(50px)" }}
        />
        <motion.div
          animate={{ x: [0, -40, 30, 0], y: [0, 50, -30, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut", delay: 8 }}
          className="absolute bottom-[-10%] right-[-5%] w-[450px] h-[450px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(91,74,201,0.1) 0%, transparent 70%)", filter: "blur(50px)" }}
        />
      </div>

      <div className="max-w-[1080px] mx-auto relative z-10">

        {/* ── Section label ── */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-20"
        >
          <motion.div initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : {}} transition={{ duration: 0.6, delay: 0.2 }} className="h-px w-12 bg-gradient-to-r from-[#0055e5] to-[#00a8c8]" style={{ transformOrigin: "left" }} />
          <span className="font-space-mono text-[0.62rem] text-[#0055e5] uppercase tracking-[0.22em]">Why Code Live</span>
          <motion.div initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : {}} transition={{ duration: 0.6, delay: 0.4 }} className="h-px flex-1 bg-gradient-to-r from-[#0055e520] to-transparent" style={{ transformOrigin: "left" }} />
        </motion.div>

        {/* ── Main grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-16 items-start">

          {/* LEFT — Reasons */}
          <div>
            <div className="overflow-hidden mb-2">
              <motion.h2
                initial={{ y: 70, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-black text-4xl md:text-5xl tracking-tight leading-[1.05]"
                style={{ color: dark ? "#ffffff" : "#0d0d1f" }}
              >
                Built Different,
              </motion.h2>
            </div>
            <div className="overflow-hidden mb-12">
              <motion.h2
                initial={{ y: 70, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="font-black text-4xl md:text-5xl tracking-tight leading-[1.05]"
                style={{ background: "linear-gradient(90deg, #0055e5, #5b4ac9, #00a8c8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
              >
                By Design.
              </motion.h2>
            </div>

            <div className="space-y-3">
              {reasons.map((item, i) => (
                <ReasonCard key={i} item={item} index={i} dark={dark} />
              ))}
            </div>
          </div>

          {/* RIGHT — Metrics card */}
          <TiltCard>
            <motion.div
              ref={rightRef}
              initial={{ opacity: 0, x: 50, scale: 0.94 }}
              animate={inView ? { opacity: 1, x: 0, scale: 1 } : {}}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-3xl overflow-hidden"
              style={{ boxShadow: dark ? "0 24px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,85,229,0.15)" : "0 24px 80px rgba(0,85,229,0.15)" }}
            >
              {/* Animated gradient border */}
              <div
                className="absolute -inset-[1px] rounded-3xl pointer-events-none"
                style={{ background: "linear-gradient(135deg, #0055e5, #5b4ac9, #00a8c8, #0055e5)", backgroundSize: "300% 300%", animation: "gradBorder 5s ease infinite", opacity: dark ? 0.35 : 0.2 }}
              />

              <div
                className="relative rounded-3xl p-8 overflow-hidden"
                style={{ background: dark ? "#0a0a1f" : "#ffffff" }}
              >
                {/* Inner glow blobs */}
                <motion.div
                  animate={{ x: [0, 30, -20, 0], y: [0, -20, 15, 0] }}
                  transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-[-50px] right-[-50px] w-56 h-56 rounded-full pointer-events-none"
                  style={{ background: "radial-gradient(circle, rgba(0,85,229,0.15) 0%, transparent 70%)", filter: "blur(25px)" }}
                />
                <motion.div
                  animate={{ x: [0, -20, 15, 0], y: [0, 15, -20, 0] }}
                  transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 5 }}
                  className="absolute bottom-[-30px] left-[-30px] w-48 h-48 rounded-full pointer-events-none"
                  style={{ background: "radial-gradient(circle, rgba(91,74,201,0.12) 0%, transparent 70%)", filter: "blur(20px)" }}
                />

                {/* Header */}
                <div className="relative z-10 mb-8">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-space-mono text-[0.58rem] uppercase tracking-[0.2em]" style={{ color: dark ? "rgba(255,255,255,0.35)" : "rgba(13,13,31,0.4)" }}>
                      Client Outcomes
                    </span>
                    <div className="flex items-center gap-1.5 rounded-full px-3 py-1" style={{ background: "rgba(0,85,229,0.1)", border: "1px solid rgba(0,85,229,0.2)" }}>
                      <motion.div animate={{ scale: [1, 1.5, 1], opacity: [1, 0.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-1.5 h-1.5 rounded-full bg-[#00a8c8]" />
                      <span className="font-space-mono text-[0.5rem] text-[#00a8c8] uppercase tracking-widest">Live Data</span>
                    </div>
                  </div>
                  <h3 className="font-black text-2xl tracking-tight" style={{ color: dark ? "#ffffff" : "#0d0d1f" }}>
                    Results That Matter
                  </h3>
                </div>

                {/* Metric bars */}
                <div className="relative z-10 space-y-7 mb-8">
                  {metrics.map((bar, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 16 }}
                      animate={rightInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.4 + i * 0.12 }}
                    >
                      <div className="flex justify-between items-baseline mb-3">
                        <span className="font-semibold text-sm" style={{ color: dark ? "rgba(255,255,255,0.8)" : "#0d0d1f" }}>
                          {bar.name}
                        </span>
                        <span className="font-black text-2xl tabular-nums" style={{ color: bar.color }}>
                          <MorphNumber value={bar.pct} color={bar.color} />
                        </span>
                      </div>
                      <GlowBar pct={bar.num} color={bar.color} delay={0.5 + i * 0.12} />
                    </motion.div>
                  ))}
                </div>

                {/* Divider */}
                <div className="relative z-10 h-px mb-8" style={{ background: dark ? "rgba(255,255,255,0.06)" : "rgba(0,85,229,0.08)" }} />

                {/* Quote */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={rightInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.9 }}
                  className="relative z-10 rounded-2xl p-6 overflow-hidden"
                  style={{ background: dark ? "rgba(0,85,229,0.07)" : "rgba(0,85,229,0.04)", border: `1px solid ${dark ? "rgba(0,85,229,0.2)" : "rgba(0,85,229,0.1)"}` }}
                >
                  <div className="text-4xl font-black leading-none mb-3" style={{ color: dark ? "rgba(0,85,229,0.3)" : "rgba(0,85,229,0.2)", fontFamily: "serif" }}>"</div>
                  <p className="text-sm leading-relaxed italic" style={{ color: dark ? "rgba(255,255,255,0.6)" : "#3a3a5c" }}>
                    We build software that solves real problems,not onnly software that looks good in demos.
                  </p>
                  <div className="flex items-center gap-2 mt-4">
                    <div className="w-6 h-px" style={{ background: "linear-gradient(90deg, #0055e5, #5b4ac9)" }} />
                    <span className="font-space-mono text-[0.52rem] uppercase tracking-widest" style={{ color: dark ? "rgba(255,255,255,0.3)" : "rgba(13,13,31,0.4)" }}>
                      Code Live Team
                    </span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </TiltCard>
        </div>
      </div>

      <style>{`
        @keyframes gradBorder {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </section>
  );
}
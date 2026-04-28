import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, animate } from "motion/react";
import { ArrowRight, Zap, TrendingUp, Users, Globe, Clock } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

/* ─── Code Ticker ──────────────────────────────────────────────────────────── */
const CODE_SNIPPETS = [
  "await deploy({ region: 'africa-east-1' })",
  "db.hospitals.sync({ realtime: true })",
  "build({ stack: 'custom', client: 'Rwanda' })",
  "auth.grant({ role: 'admin', mfa: true })",
  "workflow.automate(['invoice', 'report'])",
];

function CodeTicker() {
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const iv = setInterval(() => {
      setVisible(false);
      setTimeout(() => { setIdx(i => (i + 1) % CODE_SNIPPETS.length); setVisible(true); }, 350);
    }, 2600);
    return () => clearInterval(iv);
  }, []);
  return (
    <div className="inline-flex items-center gap-2.5 rounded-lg px-4 py-2.5" style={{ background: "rgba(4,4,15,0.75)", border: "1px solid rgba(0,85,229,0.3)", backdropFilter: "blur(16px)" }}>
      <span style={{ color: "#00a8c8", fontSize: "0.9rem" }}>›</span>
      <span className="transition-all duration-300" style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(-4px)", color: "#a0b4ff", fontFamily: "'Space Mono', monospace", fontSize: "0.65rem" }}>
        {CODE_SNIPPETS[idx]}
      </span>
      <span className="w-[5px] h-[13px] bg-[#0055e5] animate-pulse rounded-sm inline-block" />
    </div>
  );
}

/* ─── Counter ──────────────────────────────────────────────────────────────── */
function Counter({ to }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const controls = animate(0, to, { duration: 2.5, ease: "easeOut", onUpdate: v => setVal(Math.round(v)) });
    return controls.stop;
  }, [to]);
  return (
    <span className="font-black text-3xl leading-none text-white">
      {val}<span style={{ color: "#0055e5" }}>+</span>
    </span>
  );
}

/* ─── Floating Metric Card ─────────────────────────────────────────────────── */
function MetricCard({ icon: Icon, label, value, color, delay, style }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, type: "spring", stiffness: 160, damping: 18 }}
      className="absolute flex items-center gap-3 rounded-2xl px-4 py-3"
      style={{ background: "rgba(4,4,20,0.8)", border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(20px)", boxShadow: "0 8px 32px rgba(0,0,0,0.5)", ...style }}
    >
      <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${color}20`, border: `1px solid ${color}35` }}>
        <Icon size={15} style={{ color }} />
      </div>
      <div>
        <div className="font-black text-base leading-none mb-0.5 text-white">{value}</div>
        <div className="text-[0.52rem] uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.35)", fontFamily: "'Space Mono', monospace" }}>{label}</div>
      </div>
    </motion.div>
  );
}

/* ─── Main ─────────────────────────────────────────────────────────────────── */
export function HeroSection({ scrollTo }) {
  const { theme } = useTheme();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 120, damping: 22 });
  const springY = useSpring(my, { stiffness: 120, damping: 22 });

  useEffect(() => {
    const move = (e) => { mx.set(e.clientX - 16); my.set(e.clientY - 16); };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [mx, my]);

  const words = ["systems", "platforms", "software"];
  const [wordIdx, setWordIdx] = useState(0);
  const [wordVisible, setWordVisible] = useState(true);
  useEffect(() => {
    const iv = setInterval(() => {
      setWordVisible(false);
      setTimeout(() => { setWordIdx(i => (i + 1) % words.length); setWordVisible(true); }, 400);
    }, 2500);
    return () => clearInterval(iv);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center px-6 md:px-16 pt-24 pb-16 overflow-hidden"
    >
      {/* ── Hero background image ── */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/images/Hero.png')",
          backgroundSize: "cover",
          backgroundPosition: "60% center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* ── Dark overlay — stronger on left for text readability ── */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background: "linear-gradient(105deg, rgba(4,4,15,0.97) 0%, rgba(4,4,15,0.88) 30%, rgba(4,4,15,0.55) 55%, rgba(4,4,15,0.25) 100%)",
        }}
      />

      {/* ── Blue tint overlay for brand color ── */}
      <div
        className="absolute inset-0 z-[1]"
        style={{ background: "radial-gradient(ellipse 80% 60% at 20% 50%, rgba(0,85,229,0.08) 0%, transparent 70%)" }}
      />

      {/* ── Scanlines texture ── */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none opacity-[0.025]"
        style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, #0055e5 2px, #0055e5 3px)" }}
      />

      {/* ── Cursor glow ── */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-50 mix-blend-screen"
        style={{ x: springX, y: springY, background: "radial-gradient(circle, rgba(0,85,229,0.9) 0%, rgba(0,168,200,0.3) 60%, transparent 100%)", filter: "blur(2px)" }}
      />

      {/* ── Two column layout ── */}
      <div className="relative z-10 w-full max-w-[1080px] mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center min-h-[80vh]">

        {/* LEFT — Text */}
        <div className="flex flex-col">

          {/* Code ticker */}
          <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.7 }} className="mb-7">
            <CodeTicker />
          </motion.div>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.38, duration: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-8 self-start"
            style={{ background: "rgba(0,85,229,0.12)", border: "1px solid rgba(0,168,200,0.35)", backdropFilter: "blur(12px)" }}
          >
            <Zap size={10} style={{ color: "#00a8c8" }} fill="#00a8c8" />
            <span style={{ color: "#00a8c8", fontFamily: "'Space Mono', monospace", fontSize: "0.58rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase" }}>
              Rwanda's Digital Systems Partner
            </span>
          </motion.div>

          {/* Main heading */}
          <div className="mb-5">
            {/* Line 1 */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.52, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <span
                className="font-black block leading-[1.05]"
                style={{ fontSize: "clamp(2.8rem, 6.5vw, 5.2rem)", color: "#ffffff", textShadow: "0 2px 40px rgba(0,85,229,0.25)", letterSpacing: "-0.02em" }}
              >
                We build
              </span>
            </motion.div>

            {/* Line 2 — gradient + swapping word */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.68, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-baseline gap-3 leading-[1.05] flex-wrap"
            >
              <span
                className="font-black"
                style={{ fontSize: "clamp(2.8rem, 6.5vw, 5.2rem)", background: "linear-gradient(90deg, #0055e5 0%, #5b4ac9 50%, #00a8c8 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", filter: "drop-shadow(0 0 24px rgba(0,85,229,0.55))", letterSpacing: "-0.02em" }}
              >
                digital
              </span>
              <span
                className="font-black"
                style={{ fontSize: "clamp(2.8rem, 6.5vw, 5.2rem)", color: "rgba(255,255,255,0.14)", opacity: wordVisible ? 1 : 0, transform: wordVisible ? "translateY(0px)" : "translateY(10px)", transition: "opacity 0.35s ease, transform 0.35s ease", display: "inline-block", fontStyle: "italic", letterSpacing: "-0.02em" }}
              >
                {words[wordIdx]}.
              </span>
            </motion.div>
          </div>

          {/* Animated underline */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.92, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-16 h-[3px] rounded-full mb-7"
            style={{ background: "linear-gradient(90deg, #0055e5, #00a8c8)", transformOrigin: "left" }}
          />

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.88, duration: 0.8 }}
            className="text-base md:text-lg leading-relaxed mb-10 max-w-[460px]"
            style={{ color: "rgba(190,205,240,0.72)" }}
          >
            Hospital platforms · NGO tools · Cooperative software · Business ERP...we design and deploy exactly what your organization needs,{" "}
            <span style={{ color: "#5da0ff", fontWeight: 600 }}>fast and without the complexity.</span>
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.08 }}
            className="flex flex-col sm:flex-row gap-3 mb-14"
          >
            <button
              onClick={() => scrollTo?.("products")}
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full transition-all duration-300 hover:-translate-y-1"
              style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.66rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#fff", background: "linear-gradient(135deg, #0055e5, #5b4ac9)", boxShadow: "0 4px 28px rgba(0,85,229,0.5), inset 0 1px 0 rgba(255,255,255,0.15)" }}
            >
              See Our Products
              <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollTo?.("contact")}
              className="inline-flex items-center justify-center px-8 py-4 rounded-full transition-all duration-300 hover:-translate-y-1"
              style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.66rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#a0b4ff", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(0,85,229,0.35)", backdropFilter: "blur(12px)" }}
            >
              Custom Project
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.35 }}
            className="flex items-center gap-10"
          >
            {[{ to: 20, label: "Projects" }, { to: 2, label: "Countries" }, { to: 95, label: "% Satisfaction" }].map((s, i) => (
              <div key={i} className="flex flex-col gap-1">
                <Counter to={s.to} />
                <span style={{ color: "rgba(255,255,255,0.3)", fontFamily: "'Space Mono', monospace", fontSize: "0.53rem", textTransform: "uppercase", letterSpacing: "0.14em" }}>{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — Orbit visual */}
        <div className="relative hidden lg:flex items-center justify-center h-[540px]">

          {/* Glow orb behind */}
          <motion.div
            animate={{ scale: [1, 1.12, 1], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-56 h-56 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(0,85,229,0.3) 0%, rgba(91,74,201,0.12) 50%, transparent 80%)", filter: "blur(28px)" }}
          />

          {/* Orbit ring 1 */}
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 5, repeat: Infinity, ease: "linear" }} className="absolute w-72 h-72 rounded-full" style={{ border: "1px dashed rgba(0,85,229,0.25)" }} />

          {/* Orbit ring 2 */}
          <motion.div animate={{ rotate: -360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="absolute w-[22rem] h-[22rem] rounded-full" style={{ border: "1px solid rgba(91,74,201,0.18)" }} />

          {/* Orbit ring 3 */}
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 45, repeat: Infinity, ease: "linear" }} className="absolute w-[28rem] h-[28rem] rounded-full" style={{ border: "1px dashed rgba(0,168,200,0.12)" }} />

          {/* Dot ring 1 */}
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 5, repeat: Infinity, ease: "linear" }} className="absolute w-72 h-72">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#0055e5]" style={{ boxShadow: "0 0 10px rgba(0,85,229,0.9)" }} />
          </motion.div>

          {/* Dot ring 2 */}
          <motion.div animate={{ rotate: -360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="absolute w-[22rem] h-[22rem]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#00a8c8]" style={{ boxShadow: "0 0 10px rgba(0,168,200,0.9)" }} />
          </motion.div>

          {/* Center logo */}
          <motion.div
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 w-24 h-24 rounded-3xl flex flex-col items-center justify-center gap-0.5"
            style={{ background: "linear-gradient(135deg, #0055e5, #5b4ac9)", boxShadow: "0 0 50px rgba(0,85,229,0.5), inset 0 1px 0 rgba(255,255,255,0.2)" }}
          >
            <span className="text-white font-black text-xl leading-none" style={{ fontFamily: "'Space Mono', monospace" }}>CL</span>
            <span className="text-white/60 text-[0.45rem] uppercase tracking-widest" style={{ fontFamily: "'Space Mono', monospace" }}>Code Live</span>
          </motion.div>

          {/* Metric cards */}
          <MetricCard icon={TrendingUp} label="On-time Delivery" value="94%" color="#0055e5" delay={1.1} style={{ top: "4%", left: "2%" }} />
          <MetricCard icon={Users} label="Satisfaction" value="95%" color="#5b4ac9" delay={1.3} style={{ top: "4%", right: "-2%" }} />
          <MetricCard icon={Globe} label="Countries" value="5+" color="#00a8c8" delay={1.5} style={{ bottom: "16%", left: "0%" }} />
          <MetricCard icon={Clock} label="Avg. Deploy" value="2 wks" color="#0055e5" delay={1.7} style={{ bottom: "16%", right: "-2%" }} />

          {/* Floating sector tags */}
          {[
            { label: "Healthcare", top: "43%", left: "-4%" },
            { label: "NGO", top: "56%", right: "-4%" },
            { label: "Cooperative", top: "30%", right: "-4%" },
            { label: "Business", top: "69%", left: "-4%" },
          ].map((tag, i) => (
            <motion.div
              key={tag.label}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, y: [0, -7, 0] }}
              transition={{ delay: 1.9 + i * 0.12, y: { duration: 3.5 + i * 0.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.8 } }}
              className="absolute rounded-full px-3 py-1.5 text-[0.52rem] uppercase tracking-widest font-bold"
              style={{ color: "rgba(160,180,255,0.75)", background: "rgba(0,85,229,0.12)", border: "1px solid rgba(0,85,229,0.28)", fontFamily: "'Space Mono', monospace", backdropFilter: "blur(8px)", top: tag.top, left: tag.left, right: tag.right }}
            >
              {tag.label}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
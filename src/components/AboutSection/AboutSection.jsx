import { motion, useInView, useMotionValue, useTransform, useSpring } from "motion/react";
import { useTheme } from "@/context/ThemeContext";
import { useRef, useState, useEffect } from "react";
import { Rocket, MapPin, Zap, Wrench, Globe, Lock } from "lucide-react";

/* ── Animated blob background ───────────────────────────────────────────────── */
function BlobBackground({ dark }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        animate={{ x: [0, 60, -40, 0], y: [0, -50, 30, 0], scale: [1, 1.3, 0.9, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full"
        style={{ background: dark ? "radial-gradient(circle, rgba(0,85,229,0.12) 0%, transparent 70%)" : "radial-gradient(circle, rgba(0,85,229,0.07) 0%, transparent 70%)", filter: "blur(40px)" }}
      />
      <motion.div
        animate={{ x: [0, -50, 40, 0], y: [0, 40, -60, 0], scale: [1, 0.8, 1.2, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="absolute bottom-[-10%] right-[-5%] w-[450px] h-[450px] rounded-full"
        style={{ background: dark ? "radial-gradient(circle, rgba(91,74,201,0.12) 0%, transparent 70%)" : "radial-gradient(circle, rgba(91,74,201,0.07) 0%, transparent 70%)", filter: "blur(40px)" }}
      />
      <motion.div
        animate={{ x: [0, 40, -20, 0], y: [0, -30, 50, 0], scale: [1, 1.1, 0.85, 1] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut", delay: 6 }}
        className="absolute top-[40%] right-[20%] w-[300px] h-[300px] rounded-full"
        style={{ background: dark ? "radial-gradient(circle, rgba(0,168,200,0.08) 0%, transparent 70%)" : "radial-gradient(circle, rgba(0,168,200,0.05) 0%, transparent 70%)", filter: "blur(30px)" }}
      />
    </div>
  );
}

/* ── Glowing border card that draws itself ──────────────────────────────────── */
function GlowCard({ children, delay = 0, dark, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`relative group ${className}`}
    >
      {/* Animated glow border */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: delay + 0.3, duration: 1 }}
        className="absolute -inset-[1px] rounded-3xl pointer-events-none"
        style={{
          background: "linear-gradient(135deg, #0055e5, #5b4ac9, #00a8c8, #0055e5)",
          backgroundSize: "300% 300%",
          animation: inView ? "gradientShift 4s ease infinite" : "none",
          opacity: dark ? 0.4 : 0.25,
          borderRadius: "1.5rem",
        }}
      />
      <div className={`relative rounded-3xl overflow-hidden ${dark ? "bg-[#08081a]" : "bg-white"}`}>
        {children}
      </div>
    </motion.div>
  );
}

/* ── 3D tilt card ───────────────────────────────────────────────────────────── */
function TiltCard({ children, dark, className = "" }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-50, 50], [8, -8]);
  const rotateY = useTransform(x, [-50, 50], [-8, 8]);
  const springRotateX = useSpring(rotateX, { stiffness: 200, damping: 20 });
  const springRotateY = useSpring(rotateY, { stiffness: 200, damping: 20 });

  const handleMouse = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };
  const handleLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{ rotateX: springRotateX, rotateY: springRotateY, transformStyle: "preserve-3d", perspective: 800 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Live counter ───────────────────────────────────────────────────────────── */
function LiveCounter({ to, suffix = "", duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = null;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / (duration * 1000), 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(ease * to));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, to, duration]);
  return <span ref={ref}>{count}{suffix}</span>;
}

/* ── Text reveal ────────────────────────────────────────────────────────────── */
function RevealText({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div
        initial={{ y: "100%" }}
        animate={inView ? { y: 0 } : {}}
        transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ── Floating pill with hover glow ─────────────────────────────────────────── */
function Pill({ icon: Icon, label }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="group relative flex items-center gap-2 font-space-mono text-[0.62rem] tracking-wider text-[#0055e5] bg-[#0055e50a] border border-[#0055e526] rounded-full px-4 py-2 cursor-default transition-colors duration-300 hover:bg-[#0055e514] hover:border-[#0055e550] overflow-hidden"
    >
      {/* Shimmer on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: "linear-gradient(90deg, transparent, rgba(0,85,229,0.1), transparent)", animation: "shimmer 1.5s infinite" }} />
      <Icon size={11} className="relative z-10" />
      <span className="relative z-10">{label}</span>
    </motion.div>
  );
}

/* ── Main ───────────────────────────────────────────────────────────────────── */
export function AboutSection() {
  const { theme } = useTheme();
  const dark = theme === "dark";
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  const pills = [
    { icon: MapPin, label: "Based in Kigali" },
    { icon: Zap, label: "Fast Delivery" },
    { icon: Wrench, label: "Full Support" },
    { icon: Globe, label: "Pan-African" },
    { icon: Lock, label: "Secure" },
  ];

  const stats = [
    { num: 50, suffix: "+", label: "Projects" },
    { num: 5, suffix: "+", label: "Countries" },
    { num: 98, suffix: "%", label: "Satisfaction" },
    { num: 15, suffix: "+", label: "Live Systems" },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-28 px-6 md:px-10 bg-white dark:bg-[#07070f] overflow-hidden"
    >
      <BlobBackground dark={dark} />

      {/* Subtle grid */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(0,85,229,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,85,229,0.03) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

      <div className="max-w-[1080px] mx-auto relative z-10">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-20"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-px w-12 bg-gradient-to-r from-[#0055e5] to-[#00a8c8]"
            style={{ transformOrigin: "left" }}
          />
          <span className="font-space-mono text-[0.62rem] text-[#0055e5] uppercase tracking-[0.22em]">About Us</span>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="h-px flex-1 bg-gradient-to-r from-[#0055e520] to-transparent"
            style={{ transformOrigin: "left" }}
          />
        </motion.div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20">

          {/* LEFT — text */}
          <div>
            <RevealText delay={0.1} className="font-black text-4xl md:text-5xl tracking-tight text-[#0d0d1f] dark:text-white leading-[1.05] mb-2">
              Who We Are
            </RevealText>
            <RevealText delay={0.2} className="font-black text-4xl md:text-5xl tracking-tight leading-[1.05] mb-8" >
              <span style={{ background: "linear-gradient(90deg, #0055e5, #5b4ac9, #00a8c8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                & What We Do.
              </span>
            </RevealText>

            {[
              <>Code Live is a Rwandan technology company dedicated to transforming how businesses and institutions operate through <span className="text-[#0055e5] font-semibold">smart, scalable digital solutions.</span></>,
              <>Founded in Kigali, we combine deep local knowledge with world-class engineering to build systems that solve <span className="text-[#5b4ac9] font-semibold">real challenges in emerging markets.</span></>,
              <>We build <span className="text-[#0055e5] font-bold">fully customized software</span> from scratch, and offer <span className="text-[#5b4ac9] font-bold">ready-to-deploy product suites</span> for hospitals, NGOs, cooperatives and businesses.</>
            ].map((text, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.3 + i * 0.15 }}
                className="text-[#3a3a5c] dark:text-white/60 text-base leading-relaxed mb-5"
              >
                {text}
              </motion.p>
            ))}

            {/* Pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap gap-2.5 mt-10"
            >
              {pills.map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.7 + i * 0.08 }}
                >
                  <Pill {...p} />
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — glowing tilt card */}
          <TiltCard dark={dark}>
            <GlowCard dark={dark} delay={0.3}>
              <div className="relative p-8 md:p-10 overflow-hidden">

                {/* Animated inner glow blob */}
                <motion.div
                  animate={{ x: [0, 40, -20, 0], y: [0, -30, 20, 0], scale: [1, 1.3, 0.9, 1] }}
                  transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-[-60px] right-[-60px] w-64 h-64 rounded-full pointer-events-none"
                  style={{ background: "radial-gradient(circle, rgba(0,85,229,0.15) 0%, transparent 70%)", filter: "blur(20px)" }}
                />
                <motion.div
                  animate={{ x: [0, -30, 20, 0], y: [0, 20, -30, 0], scale: [1, 0.8, 1.2, 1] }}
                  transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 4 }}
                  className="absolute bottom-[-40px] left-[-40px] w-48 h-48 rounded-full pointer-events-none"
                  style={{ background: "radial-gradient(circle, rgba(91,74,201,0.12) 0%, transparent 70%)", filter: "blur(20px)" }}
                />

                {/* Live badge */}
                <div className="relative z-10 flex items-center gap-2 mb-8">
                  <div className="flex items-center gap-2 bg-[#0055e514] border border-[#0055e530] rounded-full px-3 py-1.5">
                    <motion.div
                      animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="w-1.5 h-1.5 bg-[#00a8c8] rounded-full"
                    />
                    <span className="font-space-mono text-[0.55rem] text-[#00a8c8] uppercase tracking-widest">Live & Active</span>
                  </div>
                </div>

                <h3 className="relative z-10 font-black text-2xl md:text-3xl tracking-tight text-[#0d0d1f] dark:text-white leading-tight mb-3">
                  Built for Africa.
                  <br />
                  <span style={{ background: "linear-gradient(90deg, #0055e5, #5b4ac9, #00a8c8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                    Designed for Scale.
                  </span>
                </h3>

                <p className="relative z-10 text-[#3a3a5c] dark:text-white/60 text-sm leading-relaxed mb-8">
                  We understand the unique challenges: unreliable connectivity, diverse user literacy, and local regulation. We build with these realities in mind — not around them.
                </p>

                {/* Feature rows */}
                <div className="relative z-10 space-y-3">
                  {[
                    { label: "Custom Dev", color: "#0055e5", desc: "Built from scratch for your workflow" },
                    { label: "Ready Products", color: "#5b4ac9", desc: "Deploy in days, not months" },
                    { label: "Cloud-Ready", color: "#00a8c8", desc: "Scalable from day one" },
                    { label: "Offline-First", color: "#0055e5", desc: "Works without internet" },
                  ].map((f, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      whileHover={{ x: 4 }}
                      className="flex items-center gap-3 p-3 rounded-xl border border-[#0d0d1f08] dark:border-white/5 hover:bg-[#0055e505] dark:hover:bg-white/5 transition-all duration-300 cursor-default group"
                    >
                      <div className="w-2 h-2 rounded-full flex-shrink-0 group-hover:scale-150 transition-transform" style={{ background: f.color, boxShadow: `0 0 8px ${f.color}80` }} />
                      <span className="font-bold text-sm text-[#0d0d1f] dark:text-white">{f.label}</span>
                      <span className="text-[0.68rem] text-[#3a3a5c] dark:text-white/40 ml-auto">{f.desc}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Projects live floating badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.7, rotate: -6 }}
                  animate={inView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
                  transition={{ delay: 1, type: "spring", stiffness: 200, damping: 14 }}
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  className="absolute -bottom-5 -right-3 bg-gradient-to-br from-[#0055e5] to-[#5b4ac9] rounded-2xl shadow-2xl px-5 py-3.5 flex items-center gap-3 z-20"
                  style={{ boxShadow: "0 12px 40px rgba(0,85,229,0.4)" }}
                >
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  >
                    <Rocket size={18} className="text-white" />
                  </motion.div>
                  <div>
                    <div className="font-black text-xl text-white leading-none">15+</div>
                    <div className="font-space-mono text-[0.5rem] text-white/70 uppercase tracking-widest mt-0.5">Projects Live</div>
                  </div>
                </motion.div>
              </div>
            </GlowCard>
          </TiltCard>
        </div>

        {/* ── Stats row ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 + i * 0.1, duration: 0.7 }}
              whileHover={{ y: -4, boxShadow: "0 16px 40px rgba(0,85,229,0.12)" }}
              className="relative group flex flex-col items-center justify-center py-8 px-4 rounded-2xl border border-[#0055e514] dark:border-white/10 bg-[#f4f6ff] dark:bg-[#0d0d2a] cursor-default overflow-hidden transition-all duration-300"
            >
              {/* Hover fill */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: "linear-gradient(135deg, rgba(0,85,229,0.05), rgba(91,74,201,0.05))" }} />
              <div className="relative z-10 font-black text-3xl md:text-4xl text-[#0d0d1f] dark:text-white leading-none mb-2" style={{ background: "linear-gradient(135deg, #0055e5, #5b4ac9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                <LiveCounter to={s.num} suffix={s.suffix} />
              </div>
              <div className="relative z-10 font-space-mono text-[0.56rem] text-[#0d0d1f73] dark:text-white/40 uppercase tracking-widest">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  );
}
import { motion, useInView, AnimatePresence } from "motion/react";
import { useRef, useEffect, useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import { MapPin, Mail, Phone, Clock, MessageCircle, Zap, ArrowRight } from "lucide-react";

/* ── Floating orbs ──────────────────────────────────────────────────────────── */
function BlobBg({ dark }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        animate={{ x: [0, 50, -30, 0], y: [0, -40, 30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(0,85,229,0.1) 0%, transparent 70%)", filter: "blur(50px)" }}
      />
      <motion.div
        animate={{ x: [0, -40, 30, 0], y: [0, 50, -30, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut", delay: 7 }}
        className="absolute bottom-[-10%] right-[-5%] w-[450px] h-[450px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(91,74,201,0.1) 0%, transparent 70%)", filter: "blur(50px)" }}
      />
      <motion.div
        animate={{ x: [0, 30, -20, 0], y: [0, -20, 30, 0] }}
        transition={{ duration: 32, repeat: Infinity, ease: "easeInOut", delay: 14 }}
        className="absolute top-[40%] right-[20%] w-[300px] h-[300px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(0,168,200,0.07) 0%, transparent 70%)", filter: "blur(40px)" }}
      />
    </div>
  );
}

/* ── Scan beam ──────────────────────────────────────────────────────────────── */
function ScanBeam({ dark }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        animate={{ y: ["-5%", "105%"] }}
        transition={{ duration: 7, repeat: Infinity, ease: "linear", repeatDelay: 5 }}
        className="absolute left-0 right-0 h-[1px]"
        style={{ background: `linear-gradient(90deg, transparent, ${dark ? "rgba(0,85,229,0.35)" : "rgba(0,85,229,0.12)"}, rgba(0,168,200,0.25), transparent)` }}
      />
    </div>
  );
}

/* ── Contact info card ──────────────────────────────────────────────────────── */
function InfoCard({ icon: Icon, label, val, index, dark, color = "#0055e5" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -40, scale: 0.95 }}
      animate={inView ? { opacity: 1, x: 0, scale: 1 } : {}}
      transition={{ delay: index * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ x: 5 }}
      className="relative group flex items-center gap-4 rounded-2xl p-5 overflow-hidden cursor-default"
      style={{
        background: dark ? "#0d0d1f" : "#ffffff",
        border: `1px solid ${hovered ? `${color}40` : dark ? "rgba(255,255,255,0.07)" : "rgba(0,85,229,0.08)"}`,
        boxShadow: hovered ? `0 8px 32px ${color}15` : "none",
        transition: "all 0.3s ease",
      }}
    >
      {/* Hover fill */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 pointer-events-none"
        style={{ background: `linear-gradient(135deg, ${color}08, transparent)` }}
      />

      {/* Expanding underline */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full"
        style={{ background: `linear-gradient(90deg, ${color}, #5b4ac9, transparent)`, transformOrigin: "left" }}
      />

      {/* Icon */}
      <motion.div
        animate={hovered ? { scale: 1.12, rotate: 8 } : { scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 300 }}
        className="relative z-10 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: `${color}10`, border: `1px solid ${color}20` }}
      >
        {/* Pulse glow on hover */}
        <motion.div
          animate={hovered ? { scale: [1, 1.6, 1], opacity: [0.4, 0, 0.4] } : {}}
          transition={{ duration: 1.5, repeat: hovered ? Infinity : 0 }}
          className="absolute inset-0 rounded-xl"
          style={{ background: `${color}30` }}
        />
        <Icon size={18} style={{ color }} className="relative z-10" />
      </motion.div>

      <div className="relative z-10">
        <div className="font-space-mono text-[0.52rem] uppercase tracking-widest mb-1" style={{ color: dark ? "rgba(255,255,255,0.3)" : "rgba(13,13,31,0.4)" }}>
          {label}
        </div>
        <div className="font-bold text-sm" style={{ color: dark ? "#ffffff" : "#0d0d1f" }}>
          {val}
        </div>
      </div>

      {/* Arrow appears on hover */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : -6 }}
        transition={{ duration: 0.2 }}
        className="ml-auto relative z-10"
      >
        <ArrowRight size={14} style={{ color }} />
      </motion.div>
    </motion.div>
  );
}

/* ── Main ───────────────────────────────────────────────────────────────────── */
export function ContactSection() {
  const { theme } = useTheme();
  const dark = theme === "dark";
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  const contactInfo = [
    { icon: MapPin, label: "Location", val: "Kigali, Rwanda", color: "#0055e5" },
    { icon: Mail, label: "Email", val: "info@codelive.rw", color: "#5b4ac9" },
    { icon: Phone, label: "Phone", val: "+250 737 915 713", color: "#00a8c8" },
    { icon: Clock, label: "Working Hours", val: "24/7 Support", color: "#0055e5" },
  ];

  useEffect(() => {
    const existing = document.querySelector('script[src*="vismeforms-embed"]');
    if (existing) return;
    const script = document.createElement("script");
    script.src = "https://static-bundles.visme.co/forms/vismeforms-embed.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      if (document.body.contains(script)) document.body.removeChild(script);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-28 px-6 md:px-10 overflow-hidden"
      style={{ background: dark ? "#07070f" : "#f4f6ff" }}
    >
      <BlobBg dark={dark} />
      <ScanBeam dark={dark} />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: `linear-gradient(${dark ? "rgba(0,85,229,0.04)" : "rgba(0,85,229,0.025)"} 1px, transparent 1px), linear-gradient(90deg, ${dark ? "rgba(0,85,229,0.04)" : "rgba(0,85,229,0.025)"} 1px, transparent 1px)`, backgroundSize: "56px 56px" }}
      />

      <div className="max-w-[1080px] mx-auto relative z-10">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-16"
        >
          <motion.div initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : {}} transition={{ duration: 0.6, delay: 0.2 }} className="h-px w-12 bg-gradient-to-r from-[#0055e5] to-[#00a8c8]" style={{ transformOrigin: "left" }} />
          <span className="font-space-mono text-[0.62rem] text-[#0055e5] uppercase tracking-[0.22em]">Contact Us</span>
          <motion.div initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : {}} transition={{ duration: 0.6, delay: 0.4 }} className="h-px flex-1 bg-gradient-to-r from-[#0055e520] to-transparent" style={{ transformOrigin: "left" }} />
        </motion.div>

        {/* Title */}
        <div className="overflow-hidden mb-3">
          <motion.h2
            initial={{ y: 70, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-black text-4xl md:text-5xl tracking-tight leading-[1.05]"
            style={{ color: dark ? "#ffffff" : "#0d0d1f" }}
          >
            Let's Build Together
          </motion.h2>
        </div>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.28, duration: 0.7 }}
          className="text-base md:text-lg leading-relaxed max-w-[520px] mb-16"
          style={{ color: dark ? "rgba(255,255,255,0.5)" : "#3a3a5c" }}
        >
          Whether you need a custom system or want to deploy one of our products — we'd love to hear from you.
        </motion.p>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-10 items-start">

          {/* LEFT */}
          <div className="space-y-3">
            {contactInfo.map((item, i) => (
              <InfoCard key={i} {...item} index={i} dark={dark} />
            ))}

            {/* WhatsApp CTA card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.55, duration: 0.8 }}
              className="relative rounded-2xl p-7 overflow-hidden mt-2"
              style={{ background: "linear-gradient(135deg, #0055e5, #5b4ac9)", boxShadow: "0 16px 48px rgba(0,85,229,0.35)" }}
            >
              {/* Inner glow */}
              <motion.div
                animate={{ x: [0, 30, -20, 0], y: [0, -20, 15, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[-40px] right-[-40px] w-48 h-48 rounded-full pointer-events-none"
                style={{ background: "radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 70%)", filter: "blur(20px)" }}
              />
              {/* Dot pattern */}
              <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 0)", backgroundSize: "18px 18px" }} />

              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <motion.div animate={{ rotate: [0, 15, -15, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
                    <MessageCircle size={18} className="text-white" />
                  </motion.div>
                  <span className="font-space-mono text-[0.55rem] text-white/70 uppercase tracking-widest">Quick Start</span>
                </div>
                <h4 className="font-black text-lg text-white mb-2">Not sure where to start?</h4>
                <p className="text-white/75 text-sm leading-relaxed mb-6">
                  Book a free 30-minute discovery call — no commitment, no pressure. We'll figure out the best solution together.
                </p>
                <motion.a
                  href="https://wa.me/250737915713?text=Hi%20Code%20Live%2C%20I%27d%20like%20to%20schedule%20a%20free%20demonstration%20call."
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.04, boxShadow: "0 8px 24px rgba(0,0,0,0.3)" }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 bg-white text-[#0055e5] font-space-mono text-[0.65rem] font-black px-6 py-3 rounded-full uppercase tracking-wider transition-all"
                >
                  <Zap size={11} fill="#0055e5" />
                  Schedule Call
                </motion.a>
              </div>
            </motion.div>
          </div>

          {/* RIGHT — Visme form wrapper */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.96 }}
            animate={inView ? { opacity: 1, x: 0, scale: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-3xl overflow-hidden"
            style={{
              boxShadow: dark
                ? "0 24px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,85,229,0.15)"
                : "0 24px 80px rgba(0,85,229,0.12)",
            }}
          >
            {/* Animated gradient border */}
            <div
              className="absolute -inset-[1px] rounded-3xl pointer-events-none"
              style={{ background: "linear-gradient(135deg, #0055e5, #5b4ac9, #00a8c8, #0055e5)", backgroundSize: "300% 300%", animation: "gradBorder 5s ease infinite", opacity: dark ? 0.4 : 0.2, zIndex: 0 }}
            />

            {/* Form container */}
            <div
              className="relative z-10 rounded-3xl overflow-hidden"
              style={{
                background: dark ? "#0a0a1f" : "#ffffff",
                minHeight: 600,
              }}
            >
              {/* Dark overlay on top of visme iframe in dark mode */}
              {dark && (
                <div
                  className="absolute inset-0 pointer-events-none z-20 rounded-3xl"
                  style={{ background: "linear-gradient(180deg, rgba(10,10,31,0.15) 0%, transparent 20%, transparent 80%, rgba(10,10,31,0.15) 100%)" }}
                />
              )}

              {/* Visme form */}
              <div
                className="visme_d"
                data-title="Business Contact Form"
                data-url="meqk778w-business-contact-form"
                data-domain="forms"
                data-full-page="false"
                data-min-height="500px"
                data-form-id="175607"
              />
            </div>
          </motion.div>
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
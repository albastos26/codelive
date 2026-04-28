import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, BarChart3, Users, CheckCircle2, ArrowRight, Zap } from "lucide-react";

const BADGE_COLORS = {
  Healthcare: "#0055e5",
  "Non-Profit": "#5b4ac9",
  Enterprise: "#00a8c8",
  Education: "#0055e5",
};

export function ProductModal({ product, onClose, dark }) {
  const Icon = product.icon;
  const color = BADGE_COLORS[product.badge] || "#0055e5";
  const isComingSoon = product.status.toLowerCase().includes("coming");

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-[9998]"
        style={{ background: dark ? "rgba(4,4,15,0.88)" : "rgba(13,13,31,0.65)", backdropFilter: "blur(10px)" }}
        onClick={onClose}
      />

      {/* Modal container */}
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-8 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ type: "spring", stiffness: 240, damping: 26 }}
          className="relative w-full max-w-3xl pointer-events-auto rounded-3xl overflow-hidden"
          style={{
            background: dark ? "#08081a" : "#ffffff",
            border: `1px solid ${dark ? "rgba(255,255,255,0.07)" : "rgba(0,85,229,0.1)"}`,
            boxShadow: dark ? `0 40px 100px rgba(0,0,0,0.7), 0 0 0 1px ${color}25` : `0 40px 100px rgba(0,85,229,0.18)`,
            maxHeight: "92vh",
            overflowY: "auto",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Animated top gradient bar */}
          <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${color}, #5b4ac9, #00a8c8)` }} />

          {/* Floating glow blobs inside modal */}
          <motion.div
            animate={{ x: [0, 40, -20, 0], y: [0, -30, 20, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[-60px] right-[-60px] w-72 h-72 rounded-full pointer-events-none"
            style={{ background: `radial-gradient(circle, ${color}18 0%, transparent 70%)`, filter: "blur(30px)" }}
          />
          <motion.div
            animate={{ x: [0, -30, 20, 0], y: [0, 20, -30, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 5 }}
            className="absolute bottom-[-40px] left-[-40px] w-56 h-56 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(91,74,201,0.1) 0%, transparent 70%)", filter: "blur(25px)" }}
          />

          {/* ── HEADER ── */}
          <div className="relative z-10 p-8 md:p-10 pb-6">
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 hover:rotate-90"
              style={{ background: dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)", color: dark ? "rgba(255,255,255,0.6)" : "#3a3a5c" }}
            >
              <X size={15} />
            </button>

            <div className="flex items-start gap-5">
              {/* Icon */}
              <motion.div
                initial={{ scale: 0.4, rotate: -20, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 280, damping: 18, delay: 0.1 }}
                className="relative flex-shrink-0"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-2xl"
                  style={{ background: `${color}30`, filter: "blur(8px)" }}
                />
                <div className="relative w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: `${color}15`, border: `1px solid ${color}30` }}>
                  <Icon size={28} style={{ color }} />
                </div>
              </motion.div>

              <div className="flex-1 pt-1">
                {/* Badge */}
                <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 mb-3" style={{ background: `${color}10`, border: `1px solid ${color}25` }}>
                  <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
                  <span className="font-space-mono text-[0.52rem] uppercase tracking-widest font-bold" style={{ color }}>{product.badge} Solution</span>
                </div>
                <h2 className="font-black text-2xl md:text-3xl leading-tight mb-2" style={{ color: dark ? "#ffffff" : "#0d0d1f" }}>
                  {product.name}
                </h2>
                <p className="text-sm leading-relaxed" style={{ color: dark ? "rgba(255,255,255,0.55)" : "#3a3a5c" }}>
                  {product.description}
                </p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px mx-8 md:mx-10" style={{ background: dark ? "rgba(255,255,255,0.06)" : "rgba(0,85,229,0.08)" }} />

          {/* ── CONTENT ── */}
          <div className="relative z-10 p-8 md:p-10 pt-6">

            {/* Overview */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="mb-8"
            >
              <h3 className="font-black text-base mb-3 flex items-center gap-2" style={{ color: dark ? "#ffffff" : "#0d0d1f" }}>
                <span className="w-1 h-4 rounded-full inline-block" style={{ background: `linear-gradient(180deg, ${color}, #5b4ac9)` }} />
                Overview
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: dark ? "rgba(255,255,255,0.6)" : "#3a3a5c" }}>
                {product.longDescription}
              </p>
            </motion.div>

            {/* Quick info grid */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-3 gap-3 mb-8"
            >
              {[
                { icon: Calendar, label: "Deployment", value: product.deployment, col: color },
                { icon: BarChart3, label: "Pricing", value: product.pricing, col: "#5b4ac9" },
                { icon: Users, label: "Status", value: product.status, col: isComingSoon ? "#00a8c8" : "#22c55e" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  whileHover={{ y: -2 }}
                  className="p-4 rounded-2xl transition-all"
                  style={{ background: dark ? "rgba(255,255,255,0.04)" : `${item.col}08`, border: `1px solid ${dark ? "rgba(255,255,255,0.06)" : `${item.col}18`}` }}
                >
                  <item.icon size={16} className="mb-2" style={{ color: item.col }} />
                  <div className="font-space-mono text-[0.5rem] uppercase tracking-widest mb-1.5" style={{ color: dark ? "rgba(255,255,255,0.3)" : "rgba(13,13,31,0.4)" }}>{item.label}</div>
                  <div className="font-bold text-xs leading-snug" style={{ color: item.col }}>{item.value}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28 }}
              className="mb-8"
            >
              <h3 className="font-black text-base mb-4 flex items-center gap-2" style={{ color: dark ? "#ffffff" : "#0d0d1f" }}>
                <span className="w-1 h-4 rounded-full inline-block" style={{ background: `linear-gradient(180deg, ${color}, #5b4ac9)` }} />
                Key Features
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {product.features.map((feature, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + idx * 0.05 }}
                    whileHover={{ x: 3 }}
                    className="flex items-start gap-3 p-3 rounded-xl transition-all cursor-default"
                    style={{ background: dark ? "rgba(255,255,255,0.03)" : `${color}06`, border: `1px solid ${dark ? "rgba(255,255,255,0.04)" : `${color}12`}` }}
                  >
                    <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0" style={{ color }} />
                    <span className="text-xs leading-snug" style={{ color: dark ? "rgba(255,255,255,0.65)" : "#3a3a5c" }}>{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Tech stack */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="mb-8"
            >
              <h3 className="font-black text-base mb-4 flex items-center gap-2" style={{ color: dark ? "#ffffff" : "#0d0d1f" }}>
                <span className="w-1 h-4 rounded-full inline-block" style={{ background: `linear-gradient(180deg, ${color}, #5b4ac9)` }} />
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.techStack.map((tech, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.35 + idx * 0.07 }}
                    whileHover={{ scale: 1.06, y: -2 }}
                    className="font-space-mono text-[0.6rem] px-4 py-2 rounded-full font-bold cursor-default"
                    style={{ color, background: `${color}10`, border: `1px solid ${color}25` }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="rounded-3xl p-7 text-center"
              style={{ background: dark ? `linear-gradient(135deg, ${color}12, rgba(91,74,201,0.08))` : `linear-gradient(135deg, ${color}08, rgba(91,74,201,0.06))`, border: `1px solid ${dark ? `${color}25` : `${color}15`}` }}
            >
              <div className="w-10 h-10 rounded-2xl mx-auto mb-4 flex items-center justify-center" style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
                <Zap size={18} style={{ color }} />
              </div>
              <h4 className="font-black text-lg mb-2" style={{ color: dark ? "#ffffff" : "#0d0d1f" }}>
                {isComingSoon ? "Want to be first in line?" : "Ready to Get Started?"}
              </h4>
              <p className="text-sm mb-6" style={{ color: dark ? "rgba(255,255,255,0.5)" : "#3a3a5c" }}>
                {isComingSoon
                  ? "Join the waitlist and we'll reach out as soon as it's available."
                  : "Reach out for a personalised demo — no commitment, no pressure."}
              </p>
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: `0 10px 36px ${color}55` }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  onClose();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-space-mono text-[0.65rem] uppercase tracking-wider font-bold transition-all duration-300"
                style={{ background: `linear-gradient(135deg, ${color}, #5b4ac9)`, boxShadow: `0 4px 24px ${color}45` }}
              >
                {isComingSoon ? "Join Waitlist" : "Request a Demo"}
                <ArrowRight size={13} />
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </>
  );
}
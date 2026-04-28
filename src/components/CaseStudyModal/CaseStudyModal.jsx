"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";
import { X, Calendar, Building2, Code2, CheckCircle2, ArrowRight } from "lucide-react";

/* ─── Animated Number Counter ────────────────────────────────────────────── */
function AnimatedNumber({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView) return;
    const num = parseFloat(value);
    if (isNaN(num)) { setDisplay(value); return; }
    const suffix = value.replace(/[\d.]/g, "");
    let start = 0;
    const duration = 1200;
    const step = 16;
    const increment = num / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= num) { setDisplay(`${num}${suffix}`); clearInterval(timer); return; }
      setDisplay(`${Math.floor(start)}${suffix}`);
    }, step);
    return () => clearInterval(timer);
  }, [inView, value]);

  return <span ref={ref}>{display}</span>;
}

/* ─── Info Tile (Duration / Industry / Stack) ────────────────────────────── */
function InfoTile({ icon: Icon, label, value, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-xl p-5 flex flex-col gap-2"
      style={{
        background: "var(--modal-tile-bg)",
        border: "1px solid var(--modal-tile-border)",
      }}
    >
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center"
        style={{ background: "rgba(0,85,229,0.12)" }}
      >
        <Icon className="w-5 h-5 text-[#0055e5]" />
      </div>
      <div
        className="font-mono text-[0.55rem] uppercase tracking-widest"
        style={{ color: "var(--modal-label-color)" }}
      >
        {label}
      </div>
      <div className="font-bold text-sm" style={{ color: "var(--modal-text)" }}>
        {value}
      </div>
    </motion.div>
  );
}

/* ─── Section Block ───────────────────────────────────────────────────────── */
function SectionBlock({ number, gradient, title, children, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mb-9"
    >
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-sm font-black flex-shrink-0 shadow-lg"
          style={{ background: gradient }}
        >
          {number}
        </div>
        <h3 className="font-black text-lg" style={{ color: "var(--modal-heading)" }}>
          {title}
        </h3>
      </div>
      <div className="pl-12">{children}</div>
    </motion.div>
  );
}

/* ─── Result Card ─────────────────────────────────────────────────────────── */
function ResultCard({ result, delay }) {
  // Extract leading metric if present e.g. "40% faster..."
  const match = result.match(/^(\d+[\d%×xk+.]+)/);
  const metric = match ? match[1] : null;
  const rest = metric ? result.slice(metric.length).trim() : result;

  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-xl p-4 flex items-start gap-3"
      style={{
        background: "var(--modal-result-bg)",
        border: "1px solid var(--modal-result-border)",
      }}
    >
      <div
        className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
        style={{ background: "rgba(0,168,200,0.15)" }}
      >
        <CheckCircle2 className="w-3.5 h-3.5 text-[#00a8c8]" />
      </div>
      <div>
        {metric && (
          <div className="font-black text-base text-[#0055e5] leading-none mb-0.5">
            <AnimatedNumber value={metric} />
          </div>
        )}
        <span className="text-sm font-medium" style={{ color: "var(--modal-text)" }}>
          {rest}
        </span>
      </div>
    </motion.div>
  );
}

/* ─── Modal ───────────────────────────────────────────────────────────────── */
export function CaseStudyModal({ caseStudy, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <>
      <style>{`
        :root {
          --modal-overlay: rgba(13,13,31,0.55);
          --modal-bg: #ffffff;
          --modal-header-bg: #0d0d1f;
          --modal-header-text: #ffffff;
          --modal-text: #3a3a5c;
          --modal-heading: #0d0d1f;
          --modal-tile-bg: #f4f6ff;
          --modal-tile-border: rgba(0,85,229,0.09);
          --modal-label-color: rgba(13,13,31,0.42);
          --modal-result-bg: linear-gradient(135deg, rgba(0,85,229,0.04), rgba(91,74,201,0.06));
          --modal-result-border: rgba(0,85,229,0.11);
          --modal-tech-bg: #f4f6ff;
          --modal-tech-border: rgba(0,85,229,0.12);
          --modal-tech-text: #0055e5;
          --modal-divider: rgba(13,13,31,0.07);
          --modal-scrollbar: rgba(0,85,229,0.15);
        }
        .dark {
          --modal-overlay: rgba(0,0,0,0.75);
          --modal-bg: #0d0d1f;
          --modal-header-bg: #06060f;
          --modal-header-text: #ffffff;
          --modal-text: rgba(255,255,255,0.65);
          --modal-heading: #ffffff;
          --modal-tile-bg: rgba(255,255,255,0.04);
          --modal-tile-border: rgba(255,255,255,0.08);
          --modal-label-color: rgba(255,255,255,0.35);
          --modal-result-bg: linear-gradient(135deg, rgba(0,85,229,0.09), rgba(91,74,201,0.07));
          --modal-result-border: rgba(0,85,229,0.18);
          --modal-tech-bg: rgba(0,85,229,0.1);
          --modal-tech-border: rgba(0,85,229,0.22);
          --modal-tech-text: #5b9dff;
          --modal-divider: rgba(255,255,255,0.07);
          --modal-scrollbar: rgba(0,85,229,0.3);
        }
        .modal-scroll::-webkit-scrollbar { width: 4px; }
        .modal-scroll::-webkit-scrollbar-track { background: transparent; }
        .modal-scroll::-webkit-scrollbar-thumb { background: var(--modal-scrollbar); border-radius: 99px; }
      `}</style>

      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-[9998] flex items-center justify-center p-4"
        style={{
          background: "var(--modal-overlay)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
        }}
        onClick={onClose}
      >
        {/* Modal panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 28 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 28 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="modal-scroll relative max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl"
          style={{ background: "var(--modal-bg)" }}
        >
          {/* ── Sticky Header ── */}
          <div
            className="sticky top-0 z-20 px-8 py-7 rounded-t-2xl"
            style={{
              background: "var(--modal-header-bg)",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            {/* Glowing accent line */}
            <div
              className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl"
              style={{
                background: "linear-gradient(90deg, #0055e5, #5b4ac9, #00a8c8)",
              }}
            />

            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "rgba(255,255,255,0.7)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.14)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.08)")}
            >
              <X className="w-4 h-4" />
            </button>

            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
            >
              <div className="font-mono text-[0.55rem] tracking-widest uppercase mb-2 opacity-50 text-white">
                Case Study · {caseStudy.industry}
              </div>
              <h2
                className="font-black text-2xl md:text-3xl leading-tight mb-2"
                style={{ color: "var(--modal-header-text)" }}
              >
                {caseStudy.title}
              </h2>
              <div className="flex items-center gap-2">
                <div
                  className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"
                />
                <p className="text-sm opacity-55 text-white">
                  Client: <span className="opacity-90 font-semibold">{caseStudy.client}</span>
                </p>
              </div>
            </motion.div>
          </div>

          {/* ── Content ── */}
          <div className="p-8">
            {/* Info tiles */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-9">
              <InfoTile icon={Calendar} label="Duration" value={caseStudy.duration} delay={0.1} />
              <InfoTile icon={Building2} label="Industry" value={caseStudy.industry} delay={0.16} />
              <InfoTile
                icon={Code2}
                label="Tech Stack"
                value={caseStudy.tech.slice(0, 2).join(", ")}
                delay={0.22}
              />
            </div>

            {/* Divider */}
            <div className="w-full h-px mb-9" style={{ background: "var(--modal-divider)" }} />

            {/* Challenge */}
            <SectionBlock
              number="1"
              gradient="linear-gradient(135deg, #0055e5, #5b4ac9)"
              title="The Challenge"
              delay={0.18}
            >
              <p className="text-sm leading-relaxed" style={{ color: "var(--modal-text)" }}>
                {caseStudy.challenge}
              </p>
            </SectionBlock>

            {/* Solution */}
            <SectionBlock
              number="2"
              gradient="linear-gradient(135deg, #00a8c8, #0055e5)"
              title="Our Solution"
              delay={0.26}
            >
              <p className="text-sm leading-relaxed" style={{ color: "var(--modal-text)" }}>
                {caseStudy.solution}
              </p>
            </SectionBlock>

            {/* Results */}
            <SectionBlock
              number="3"
              gradient="linear-gradient(135deg, #5b4ac9, #00a8c8)"
              title="Measurable Results"
              delay={0.34}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {caseStudy.results.map((result, idx) => (
                  <ResultCard key={idx} result={result} delay={0.38 + idx * 0.07} />
                ))}
              </div>
            </SectionBlock>

            {/* Tech Stack */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.44, duration: 0.5 }}
              className="mb-9"
            >
              <h3 className="font-black text-base mb-4" style={{ color: "var(--modal-heading)" }}>
                Technology Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {caseStudy.tech.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-1.5 rounded-full text-sm font-semibold"
                    style={{
                      background: "var(--modal-tech-bg)",
                      border: "1px solid var(--modal-tech-border)",
                      color: "var(--modal-tech-text)",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.55 }}
              className="relative rounded-2xl p-7 text-center overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #0055e5 0%, #5b4ac9 60%, #00a8c8 100%)",
              }}
            >
              {/* subtle shimmer */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "radial-gradient(ellipse at 30% 50%, rgba(255,255,255,0.1) 0%, transparent 65%)",
                }}
              />
              <h4 className="font-black text-lg text-white mb-2 relative z-10">
                Have a Similar Challenge?
              </h4>
              <p className="text-white/80 text-sm mb-6 relative z-10">
                Let's discuss how we can help transform your organization.
              </p>
              <button
                onClick={() => {
                  onClose();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="relative z-10 inline-flex items-center gap-2 bg-white text-[#0055e5] font-mono text-xs font-bold px-8 py-3.5 rounded-full uppercase tracking-widest transition-all duration-300 hover:shadow-[0_8px_32px_rgba(255,255,255,0.35)] hover:-translate-y-0.5 hover:gap-3"
              >
                Start Your Project
                <ArrowRight size={14} />
              </button>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}
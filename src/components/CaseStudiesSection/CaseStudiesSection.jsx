"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { BarChart3, ArrowUpRight, Zap } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader/SectionHeader";
import { caseStudiesData } from "@/data/productsData";

/* ─── Cinematic Case Study Card ──────────────────────────────────────────── */
function CaseCard({ c, index, onSelectCaseStudy }) {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [spotX, setSpotX] = useState(50);
  const [spotY, setSpotY] = useState(50);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springCfg = { stiffness: 180, damping: 20, mass: 0.6 };
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [6, -6]), springCfg);
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-6, 6]), springCfg);
  const imgX = useSpring(useTransform(rawX, [-0.5, 0.5], [-8, 8]), springCfg);
  const imgY = useSpring(useTransform(rawY, [-0.5, 0.5], [-6, 6]), springCfg);

  const handleMouseMove = useCallback((e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(x);
    rawY.set(y);
    setSpotX(((e.clientX - rect.left) / rect.width) * 100);
    setSpotY(((e.clientY - rect.top) / rect.height) * 100);
  }, [rawX, rawY]);

  const handleMouseLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
    setHovered(false);
  }, [rawX, rawY]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.13, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1000 }}
      className="w-full"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        onClick={() => onSelectCaseStudy(c)}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="group relative rounded-2xl overflow-hidden cursor-pointer h-full"
      >
        {/* Card background & border */}
        <div
          className="absolute inset-0 rounded-2xl transition-all duration-500"
          style={{
            background: "var(--cs-card-bg)",
            border: "1px solid var(--cs-card-border)",
            boxShadow: hovered ? "var(--cs-card-shadow-hover)" : "var(--cs-card-shadow)",
          }}
        />

        {/* Glowing sweep border on hover */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-500"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(280px circle at ${spotX}% ${spotY}%, var(--cs-spotlight), transparent 70%)`,
          }}
        />

        {/* Animated gradient border */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            padding: "1px",
            background: hovered
              ? "linear-gradient(135deg, rgba(0,85,229,0.5), rgba(91,74,201,0.3), rgba(0,168,200,0.4))"
              : "transparent",
            WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
            transition: "background 0.4s ease",
          }}
        />

        {/* Image with parallax */}
        <div className="h-52 overflow-hidden relative rounded-t-2xl">
          <motion.img
            src={c.image}
            alt={c.title}
            style={{ x: imgX, y: imgY, scale: 1.12 }}
            className="w-full h-full object-cover"
          />
          {/* Image overlay gradient */}
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to bottom, transparent 40%, var(--cs-img-overlay) 100%)",
            }}
          />

          {/* Industry badge */}
          <div className="absolute top-4 left-4 flex items-center gap-1.5">
            <span
              className="font-mono text-[0.55rem] font-bold text-white px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm"
              style={{ background: "rgba(0,85,229,0.85)", border: "1px solid rgba(255,255,255,0.2)" }}
            >
              {c.industry}
            </span>
          </div>

          {/* Top-right metric pill */}
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.13 + 0.3 }}
            className="absolute top-4 right-4 flex items-center gap-1.5 backdrop-blur-sm px-3 py-1.5 rounded-full"
            style={{
              background: "rgba(0,0,0,0.45)",
              border: "1px solid rgba(255,255,255,0.15)",
            }}
          >
            <Zap size={10} className="text-amber-400" />
            <span className="text-[0.55rem] font-bold text-white uppercase tracking-wide">
              {c.results[0].split(" ")[0]}
            </span>
          </motion.div>
        </div>

        {/* Card body */}
        <div className="relative p-7 z-10">
          <h3
            className="font-black text-[1.15rem] leading-snug mb-3 transition-colors duration-300"
            style={{
              color: hovered ? "#0055e5" : "var(--cs-card-title)",
            }}
          >
            {c.title}
          </h3>
          <p
            className="text-sm leading-relaxed mb-6 line-clamp-3"
            style={{ color: "var(--cs-card-text)" }}
          >
            {c.challenge.substring(0, 115)}…
          </p>

          {/* Footer */}
          <div
            className="flex items-center justify-between pt-5"
            style={{ borderTop: "1px solid var(--cs-divider)" }}
          >
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: "rgba(0,85,229,0.1)" }}
              >
                <BarChart3 size={15} className="text-[#0055e5]" />
              </div>
              <span className="font-mono text-[0.58rem] font-bold text-[#0055e5] uppercase tracking-wider">
                {c.results.length} Key Results
              </span>
            </div>

            {/* Animated arrow button */}
            <motion.div
              animate={{ x: hovered ? 2 : 0, y: hovered ? -2 : 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300"
              style={{
                background: hovered ? "#0055e5" : "var(--cs-arrow-bg)",
                color: hovered ? "#fff" : "var(--cs-arrow-color)",
              }}
            >
              <ArrowUpRight size={16} />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Section ─────────────────────────────────────────────────────────────── */
export function CaseStudiesSection({ onSelectCaseStudy }) {
  return (
    <section
      className="relative py-28 px-6 md:px-10 overflow-hidden"
      style={{ background: "var(--cs-section-bg)" }}
    >
      <style>{`
        :root {
          --cs-section-bg: #f8faff;
          --cs-card-bg: rgba(255,255,255,0.95);
          --cs-card-border: rgba(0,85,229,0.09);
          --cs-card-shadow: 0 2px 20px rgba(0,85,229,0.05), 0 1px 4px rgba(0,0,0,0.04);
          --cs-card-shadow-hover: 0 20px 56px rgba(0,85,229,0.16), 0 4px 16px rgba(0,0,0,0.07);
          --cs-spotlight: rgba(0,85,229,0.07);
          --cs-img-overlay: rgba(13,13,31,0.35);
          --cs-card-title: #0d0d1f;
          --cs-card-text: #3a3a5c;
          --cs-divider: rgba(13,13,31,0.07);
          --cs-arrow-bg: rgba(0,85,229,0.08);
          --cs-arrow-color: #0055e5;
        }
        .dark {
          --cs-section-bg: #07070f;
          --cs-card-bg: rgba(13,13,31,0.90);
          --cs-card-border: rgba(255,255,255,0.07);
          --cs-card-shadow: 0 2px 20px rgba(0,0,0,0.4), 0 1px 4px rgba(0,0,0,0.25);
          --cs-card-shadow-hover: 0 20px 56px rgba(0,85,229,0.25), 0 4px 16px rgba(0,0,0,0.35);
          --cs-spotlight: rgba(0,85,229,0.12);
          --cs-img-overlay: rgba(7,7,15,0.55);
          --cs-card-title: #ffffff;
          --cs-card-text: rgba(255,255,255,0.58);
          --cs-divider: rgba(255,255,255,0.07);
          --cs-arrow-bg: rgba(0,85,229,0.15);
          --cs-arrow-color: #5b9dff;
        }
      `}</style>

      {/* Subtle background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-20 right-1/4 w-[600px] h-[600px] rounded-full opacity-40 dark:opacity-30"
          style={{
            background: "radial-gradient(circle, rgba(0,85,229,0.06) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div
          className="absolute -bottom-10 left-1/3 w-[500px] h-[500px] rounded-full opacity-40 dark:opacity-20"
          style={{
            background: "radial-gradient(circle, rgba(91,74,201,0.06) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      <div className="max-w-[1080px] mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeader
            label="Our Success Stories"
            title="Impactful Solutions"
            subtitle="Real-world examples of how we've helped organizations scale their digital operations."
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
          {caseStudiesData.map((c, i) => (
            <CaseCard
              key={i}
              c={c}
              index={i}
              onSelectCaseStudy={onSelectCaseStudy}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
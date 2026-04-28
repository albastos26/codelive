import { motion, AnimatePresence, useInView } from "motion/react";
import { useRef, useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import {
  Code2, Globe, Smartphone, Layers, Cloud, ShieldCheck,
  ChevronRight, X, CheckCircle2, ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    color: "#0055e5",
    name: "Custom Software Development",
    tagline: "Your vision, built exactly as you imagined.",
    desc: "We don't believe in one-size-fits-all. We sit with you, understand how your team actually works, and build something that fits like a glove , not something you have to bend your workflow around.",
    details: "Every organisation is different. A hospital in Kigali has different needs than an NGO in Nairobi. We take the time to understand your specific challenges, your people, and your goals then we engineer a solution that grows with you from day one.",
    perks: [
      "Requirements workshops with your team",
      "Iterative development with regular demos",
      "Built to your exact workflow, not a template",
      "Handover training and full documentation",
    ],
    timeline: "4–12 weeks",
    ideal: "Organisations with unique processes that off-the-shelf tools can't handle",
  },
  {
    icon: Globe,
    color: "#5b4ac9",
    name: "Web Application Development",
    tagline: "Fast, beautiful, and built to last.",
    desc: "Whether you need a client portal, an internal dashboard, or a full platform , we build web applications that are snappy, secure, and actually enjoyable to use. No bloat, no excuses.",
    details: "A great web app isn't just functional , it earns trust. We design with your end users in mind: clear interfaces, fast loading times, and solid security. We build for low-bandwidth environments too, because we know connectivity isn't always guaranteed.",
    perks: [
      "Responsive on every screen size",
      "Optimised for low-bandwidth environments",
      "Role-based access and user management",
      "Analytics dashboard built in",
    ],
    timeline: "3–8 weeks",
    ideal: "Businesses and institutions needing a reliable digital presence or internal platform",
  },
  {
    icon: Smartphone,
    color: "#00a8c8",
    name: "Mobile App Development",
    tagline: "Put the power in your people's hands.",
    desc: "We build mobile apps that work for real people in real African conditions and offline when needed, fast when connected, and intuitive enough that even first-time smartphone users feel at home.",
    details: "Mobile is often where the most important work happens. Whether it's a field agent collecting data, a manager approving requests on the go, or a patient booking an appointment, we make sure the experience feels smooth and natural.",
    perks: [
      "Android & iOS from a single codebase",
      "Offline-first architecture",
      "Push notifications and real-time sync",
      "App store submission support",
    ],
    timeline: "6–14 weeks",
    ideal: "Teams that work in the field or organisations serving mobile-first users",
  },
  {
    icon: Layers,
    color: "#0055e5",
    name: "System Integration",
    tagline: "Make your existing tools actually talk to each other.",
    desc: "If you're tired of copy-pasting between systems, double-entering data, or waiting days for reports , we can help you. Your tools should work together, not against you.",
    details: "Most organisations already have systems in place; accounting software, a CRM, an ERP. The problem is they don't communicate. We build the bridges: APIs, middleware, automated data flows so information gets where it needs to go without any manual effort.",
    perks: [
      "API design and third-party integrations",
      "Automated data pipelines",
      "Legacy system compatibility",
      "Real-time data synchronisation",
    ],
    timeline: "2–6 weeks",
    ideal: "Organisations using multiple tools that don't share data seamlessly",
  },
  {
    icon: Cloud,
    color: "#5b4ac9",
    name: "Cloud & Infrastructure",
    tagline: "Solid foundations, so you never have to worry.",
    desc: "Your systems should just work quietly, reliably, at 2am as well as 2pm. We handle the infrastructure so your team can focus on what actually matters.",
    details: "From cloud migration to DevOps pipelines and uptime monitoring, we build infrastructure that scales. We don't just set it up and disappear ; we monitor it, maintain it, and improve it as your organisation grows.",
    perks: [
      "99.7%+ uptime SLA",
      "Automated backups and disaster recovery",
      "Scalable cloud architecture",
      "24/7 monitoring and alerts",
    ],
    timeline: "1–4 weeks",
    ideal: "Any organisation that needs reliable, scalable, and secure hosting",
  },
  {
    icon: ShieldCheck,
    color: "#00a8c8",
    name: "Support & Maintenance",
    tagline: "We stay with you. Long after launch.",
    desc: "Launching is just the beginning. We're not the kind of team that builds something and ghosts you. We stick around, keep things running smoothly, and grow the system as your needs evolve.",
    details: "Software is never truly 'done'. Requirements change, teams grow, new features are needed. Our ongoing support plans mean you always have someone who knows your system deeply and isready to fix, improve, and advise whenever you need it.",
    perks: [
      "Priority bug fixes and security patches",
      "Monthly performance reviews",
      "Feature additions as you grow",
      "Dedicated point of contact",
    ],
    timeline: "Ongoing",
    ideal: "Any organisation that wants peace of mind after go-live",
  },
];

/* ── Blob background ─────────────────────────────────────────────────────────── */
function BlobBg() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        animate={{ x: [0, 50, -30, 0], y: [0, -40, 30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(0,85,229,0.07) 0%, transparent 70%)", filter: "blur(40px)" }}
      />
      <motion.div
        animate={{ x: [0, -40, 30, 0], y: [0, 50, -40, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut", delay: 5 }}
        className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(91,74,201,0.07) 0%, transparent 70%)", filter: "blur(40px)" }}
      />
    </div>
  );
}

/* ── Service card ─────────────────────────────────────────────────────────────── */
function ServiceCard({ svc, index, onOpen, dark }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const Icon = svc.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className="group relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-300"
      style={{ boxShadow: dark ? "0 4px 24px rgba(0,0,0,0.3)" : "0 4px 24px rgba(0,85,229,0.06)" }}
      onClick={() => onOpen(svc)}
    >
      {/* Gradient border on hover */}
      <div
        className="absolute -inset-[1px] rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `linear-gradient(135deg, ${svc.color}, #5b4ac9, #00a8c8)`, zIndex: 0 }}
      />

      <div
        className="relative z-10 h-full rounded-3xl p-7 flex flex-col"
        style={{ background: dark ? "#0d0d1f" : "#ffffff" }}
      >
        {/* Top accent line — animates in on hover */}
        <div
          className="absolute top-0 left-0 right-0 h-[3px] opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-t-3xl"
          style={{ background: `linear-gradient(90deg, ${svc.color}, #5b4ac9, #00a8c8)` }}
        />

        {/* Icon */}
        <motion.div
          whileHover={{ rotate: [0, -8, 8, 0], scale: 1.1 }}
          transition={{ duration: 0.5 }}
          className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 flex-shrink-0"
          style={{ background: `${svc.color}12`, border: `1px solid ${svc.color}25` }}
        >
          <Icon size={22} style={{ color: svc.color }} />
        </motion.div>

        {/* Tagline chip */}
        <div
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 mb-4 self-start"
          style={{ background: `${svc.color}0f`, border: `1px solid ${svc.color}20` }}
        >
          <div className="w-1 h-1 rounded-full" style={{ background: svc.color }} />
          <span className="font-space-mono text-[0.52rem] uppercase tracking-widest" style={{ color: svc.color }}>
            {svc.tagline}
          </span>
        </div>

        <h3 className="font-black text-lg leading-snug mb-3" style={{ color: dark ? "#ffffff" : "#0d0d1f" }}>
          {svc.name}
        </h3>
        <p className="text-sm leading-relaxed flex-grow mb-6" style={{ color: dark ? "rgba(255,255,255,0.55)" : "#3a3a5c" }}>
          {svc.desc}
        </p>

        {/* Learn more button */}
        <div className="flex items-center gap-2 group/btn self-start">
          <span
            className="font-space-mono text-[0.6rem] uppercase tracking-wider font-bold"
            style={{ color: svc.color }}
          >
            Learn More
          </span>
          <motion.div
            className="w-5 h-5 rounded-full flex items-center justify-center"
            style={{ background: `${svc.color}15` }}
            whileHover={{ scale: 1.2, x: 3 }}
          >
            <ArrowRight size={10} style={{ color: svc.color }} />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Modal ────────────────────────────────────────────────────────────────────── */
function Modal({ svc, onClose, dark }) {
  if (!svc) return null;
  const Icon = svc.icon;

  return (
    <AnimatePresence>
      {svc && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[9998]"
            style={{ background: dark ? "rgba(4,4,15,0.85)" : "rgba(13,13,31,0.6)", backdropFilter: "blur(8px)" }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.88, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-8 pointer-events-none"
          >
            <div
              className="relative w-full max-w-2xl rounded-3xl overflow-hidden pointer-events-auto"
              style={{
                background: dark ? "#0a0a1f" : "#ffffff",
                border: `1px solid ${dark ? "rgba(255,255,255,0.08)" : "rgba(0,85,229,0.1)"}`,
                boxShadow: dark ? "0 40px 100px rgba(0,0,0,0.6), 0 0 0 1px rgba(0,85,229,0.15)" : "0 40px 100px rgba(0,85,229,0.15)",
                maxHeight: "90vh",
                overflowY: "auto",
              }}
            >
              {/* Gradient top bar */}
              <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${svc.color}, #5b4ac9, #00a8c8)` }} />

              {/* Animated glow inside modal */}
              <motion.div
                animate={{ x: [0, 30, -20, 0], y: [0, -20, 15, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[-80px] right-[-80px] w-80 h-80 rounded-full pointer-events-none"
                style={{ background: `radial-gradient(circle, ${svc.color}18 0%, transparent 70%)`, filter: "blur(30px)" }}
              />

              <div className="relative z-10 p-8 md:p-10">
                {/* Close button */}
                <button
                  onClick={onClose}
                  className="absolute top-6 right-6 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{ background: dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)", color: dark ? "rgba(255,255,255,0.6)" : "#3a3a5c" }}
                >
                  <X size={16} />
                </button>

                {/* Icon + name */}
                <div className="flex items-start gap-5 mb-6">
                  <motion.div
                    initial={{ scale: 0.5, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                    className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${svc.color}15`, border: `1px solid ${svc.color}30` }}
                  >
                    <Icon size={26} style={{ color: svc.color }} />
                  </motion.div>
                  <div>
                    <div className="font-space-mono text-[0.55rem] uppercase tracking-widest mb-2" style={{ color: svc.color }}>
                      {svc.tagline}
                    </div>
                    <h2 className="font-black text-2xl md:text-3xl leading-tight" style={{ color: dark ? "#ffffff" : "#0d0d1f" }}>
                      {svc.name}
                    </h2>
                  </div>
                </div>

                {/* Description */}
                <p className="text-base leading-relaxed mb-6" style={{ color: dark ? "rgba(255,255,255,0.65)" : "#3a3a5c" }}>
                  {svc.details}
                </p>

                {/* Divider */}
                <div className="h-px mb-6" style={{ background: dark ? "rgba(255,255,255,0.07)" : "rgba(0,85,229,0.08)" }} />

                {/* What's included */}
                <div className="mb-6">
                  <h4 className="font-bold text-sm mb-4" style={{ color: dark ? "rgba(255,255,255,0.5)" : "rgba(13,13,31,0.45)", fontFamily: "'Space Mono', monospace", textTransform: "uppercase", letterSpacing: "0.12em", fontSize: "0.6rem" }}>
                    What's included
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {svc.perks.map((perk, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + i * 0.08 }}
                        className="flex items-start gap-3 p-3 rounded-2xl"
                        style={{ background: dark ? "rgba(255,255,255,0.04)" : `${svc.color}07`, border: `1px solid ${dark ? "rgba(255,255,255,0.05)" : `${svc.color}15`}` }}
                      >
                        <CheckCircle2 size={15} className="mt-0.5 flex-shrink-0" style={{ color: svc.color }} />
                        <span className="text-sm leading-snug" style={{ color: dark ? "rgba(255,255,255,0.7)" : "#3a3a5c" }}>
                          {perk}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Timeline + Ideal for */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="p-4 rounded-2xl" style={{ background: dark ? "rgba(255,255,255,0.04)" : `${svc.color}08`, border: `1px solid ${dark ? "rgba(255,255,255,0.06)" : `${svc.color}15`}` }}>
                    <div className="font-space-mono text-[0.52rem] uppercase tracking-widest mb-2" style={{ color: dark ? "rgba(255,255,255,0.35)" : "rgba(13,13,31,0.4)" }}>Typical Timeline</div>
                    <div className="font-black text-base" style={{ color: svc.color }}>{svc.timeline}</div>
                  </div>
                  <div className="p-4 rounded-2xl" style={{ background: dark ? "rgba(255,255,255,0.04)" : `${svc.color}08`, border: `1px solid ${dark ? "rgba(255,255,255,0.06)" : `${svc.color}15`}` }}>
                    <div className="font-space-mono text-[0.52rem] uppercase tracking-widest mb-2" style={{ color: dark ? "rgba(255,255,255,0.35)" : "rgba(13,13,31,0.4)" }}>Ideal For</div>
                    <div className="text-xs leading-snug" style={{ color: dark ? "rgba(255,255,255,0.65)" : "#3a3a5c" }}>{svc.ideal}</div>
                  </div>
                </div>

                {/* CTA */}
                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: `0 8px 32px ${svc.color}50` }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 rounded-2xl font-space-mono text-[0.68rem] uppercase tracking-wider font-bold text-white flex items-center justify-center gap-2 transition-all duration-300"
                  style={{ background: `linear-gradient(135deg, ${svc.color}, #5b4ac9)`, boxShadow: `0 4px 20px ${svc.color}40` }}
                >
                  Get Started with This Service
                  <ArrowRight size={14} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/* ── Main Section ─────────────────────────────────────────────────────────────── */
export function ServicesSection() {
  const { theme } = useTheme();
  const dark = theme === "dark";
  const [selected, setSelected] = useState(null);
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-80px" });

  return (
    <>
      <section
        id="services"
        className="relative py-28 px-6 md:px-10 overflow-hidden"
        style={{ background: dark ? "#07070f" : "#f4f6ff" }}
      >
        <BlobBg />

        <div className="max-w-[1080px] mx-auto relative z-10">

          {/* Section label */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={titleInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-16"
            ref={titleRef}
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={titleInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-px w-12 bg-gradient-to-r from-[#0055e5] to-[#00a8c8]"
              style={{ transformOrigin: "left" }}
            />
            <span className="font-space-mono text-[0.62rem] text-[#0055e5] uppercase tracking-[0.22em]">Our Services</span>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={titleInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="h-px flex-1 bg-gradient-to-r from-[#0055e520] to-transparent"
              style={{ transformOrigin: "left" }}
            />
          </motion.div>

          {/* Title */}
          <div className="overflow-hidden mb-4">
            <motion.h2
              initial={{ y: 60, opacity: 0 }}
              animate={titleInView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-black text-4xl md:text-5xl tracking-tight leading-[1.05]"
              style={{ color: dark ? "#ffffff" : "#0d0d1f" }}
            >
              What We Do
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="text-base md:text-lg leading-relaxed max-w-[540px] mb-16"
            style={{ color: dark ? "rgba(255,255,255,0.55)" : "#3a3a5c" }}
          >
            From the first meeting to the moment of launching , we're your technology partner, not just a vendor.
          </motion.p>

          {/* Cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((svc, i) => (
              <ServiceCard
                key={i}
                svc={svc}
                index={i}
                onOpen={setSelected}
                dark={dark}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      <Modal svc={selected} onClose={() => setSelected(null)} dark={dark} />
    </>
  );
}
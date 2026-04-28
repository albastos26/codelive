import { motion } from "motion/react";

export function SectionHeader({ label, title, subtitle }) {
  return (
    <div className="mb-12">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-space-mono text-[0.67rem] text-cyan-600 tracking-[0.18em] uppercase block mb-3"
      >
        {label}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="font-montserrat font-black text-3xl md:text-5xl tracking-tight text-[#0d0d1f] dark:text-white leading-none mb-4"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-[#3a3a5c] dark:text-white/60 text-base md:text-lg max-w-[600px]"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
import { motion } from "motion/react";

export function StatsSection() {
  const stats = [
    { num: "20+", label: "Projects Delivered" },
    { num: "10+", label: "Industries Served" },
    { num: "5+", label: "Countries Reached" },
    { num: "95%", label: "Client Satisfaction" },
  ];

  return (
    <div className="bg-white dark:bg-[#0d0d1f] border-y border-[#0d0d1f0f] dark:border-white/10 py-10 px-10 flex flex-wrap justify-center gap-12 md:gap-20">
      {stats.map((stat, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="text-center min-w-[150px]"
        >
          <div className="font-black text-4xl text-[#0055e5] mb-1">{stat.num}</div>
          <div className="font-space-mono text-[0.62rem] text-[#0d0d1f73] dark:text-white/50 uppercase tracking-widest">{stat.label}</div>
        </motion.div>
      ))}
    </div>
  );
}
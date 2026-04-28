import { motion } from "motion/react";

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-[#f4f6ff] z-[9999] flex flex-col items-center justify-center gap-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="font-montserrat font-black text-4xl md:text-6xl tracking-tighter bg-gradient-to-br from-[#0055e5] via-[#5b4ac9] to-[#00a8c8] bg-clip-text text-transparent"
      >
        Code Live Ltd
      </motion.div>
      <div className="w-[180px] h-0.5 bg-[#0055e51f] rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
          className="h-full bg-gradient-to-r from-[#0055e5] to-[#00a8c8]"
        />
      </div>
      <div className="font-space-mono text-[0.64rem] text-[#0d0d1f73] tracking-[0.14em] uppercase">
        Initializing Digital Systems...
      </div>
    </div>
  );
}

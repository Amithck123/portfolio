import { motion } from "framer-motion";

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-[#020617]">

      {/* Blue Glow */}
      <motion.div
        animate={{
          x: [0, 200, -150, 0],
          y: [0, -150, 120, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-20 left-20 w-[450px] h-[450px]
        rounded-full bg-blue-500/20 blur-[140px]"
      />

      {/* Purple Glow */}
      <motion.div
        animate={{
          x: [0, -180, 180, 0],
          y: [0, 180, -100, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-10 right-20 w-[500px] h-[500px]
        rounded-full bg-violet-500/20 blur-[160px]"
      />

      {/* Cyan Glow */}
      <motion.div
        animate={{
          x: [0, 100, -200, 0],
          y: [0, -120, 120, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2
        w-[420px] h-[420px]
        rounded-full bg-cyan-500/15 blur-[150px]"
      />

      {/* Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Radial Fade */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, transparent 0%, #020617 80%)",
        }}
      />
    </div>
  );
}
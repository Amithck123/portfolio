import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#020617]"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: 0.8,
            },
          }}
        >
          <div className="flex flex-col items-center">

            {/* Logo */}

            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                repeat: Infinity,
                duration: 2,
                ease: "linear",
              }}
              className="w-24 h-24 rounded-full border-4
              border-blue-500
              border-t-transparent"
            />

            {/* Name */}

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.4,
              }}
              className="mt-8 text-4xl font-black tracking-wide"
            >
              Amith C K
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 0.7,
              }}
              className="text-gray-400 mt-3"
            >
              Full Stack Developer
            </motion.p>

            {/* Loading Bar */}

            <div className="w-72 h-2 bg-slate-700 rounded-full overflow-hidden mt-10">

              <motion.div
                initial={{
                  width: 0,
                }}
                animate={{
                  width: "100%",
                }}
                transition={{
                  duration: 2,
                }}
                className="h-full bg-gradient-to-r
                from-cyan-400
                via-blue-500
                to-violet-500"
              />

            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
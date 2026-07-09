import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {

    const { scrollYProgress } = useScroll();

    const scaleX = useSpring(scrollYProgress, {
        stiffness: 120,
        damping: 30,
        restDelta: 0.001,
    });

    return (
        <motion.div
            style={{ scaleX }}
            className={`fixed top-0 left-0 right-0 h-[5px] origin-left z-[9999] bg-gradient-to-r from-cyan-400 via-blue-500 via-violet-500 to-pink-500 shadow-[0_0_20px_#3b82f6]`}
        />
    );
}
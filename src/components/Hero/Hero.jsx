import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import {
  ArrowDown,
  Download,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6"
    >
      <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-12 items-center">

        {/* LEFT */}
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <p className="uppercase tracking-[5px] text-blue-400 font-semibold mb-3">
            Welcome to my portfolio
          </p>

          <h1 className="text-5xl lg:text-7xl font-black leading-tight">
            Hi, I'm
            <br />
            <span className="text-blue-500">
              Amith C K
            </span>
          </h1>

          <div className="mt-6 text-2xl lg:text-3xl font-semibold h-12">
            <Typewriter
              words={[
                "Full Stack Developer",
                "MERN Stack Developer",
                "React Developer",
                "Java Developer",
                "Backend Developer",
              ]}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={40}
              delaySpeed={1800}
            />
          </div>

          <p className="mt-8 text-gray-300 leading-8 max-w-xl">
            Passionate Full Stack Developer building scalable web
            applications using React, Node.js, Express, MongoDB and Java.
            I enjoy creating beautiful UI with secure backend systems.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <a
              href="#projects"
              className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-semibold transition"
            >
              View Projects
            </a>

            <a
              href="/resume.pdf"
              download
              className="border border-white/20 hover:border-blue-500 px-8 py-4 rounded-xl flex items-center gap-2 transition"
            >
              <Download size={20} />
              Download Resume
            </a>

          </div>

          <div className="flex gap-6 mt-10">

            <a
              href="https://github.com/Amithck123"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-500 transition"
            >
              <Github size={28} />
            </a>

            <a
              href="https://www.linkedin.com/in/amith-c-k-7892b3364"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-500 transition"
            >
              <Linkedin size={28} />
            </a>

            <a
              href="mailto:meamithck@gmail.com"
              className="hover:text-blue-500 transition"
            >
              <Mail size={28} />
            </a>

          </div>

        </motion.div>

        {/* RIGHT */}

        <motion.div
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center"
        >

          <div className="absolute w-96 h-96 rounded-full bg-blue-600 blur-[140px] opacity-30"></div>

          <div className="relative">

            <img
              src="/images/Profile.png"
              alt="Amith"
              className="w-[380px] lg:w-[450px] rounded-full border-4 border-blue-500 shadow-2xl"
            />

          </div>

        </motion.div>

      </div>

      <motion.a
        href="#about"
        animate={{ y: [0, 15, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="absolute bottom-10"
      >
        <ArrowDown size={32} />
      </motion.a>
    </section>
  );
}
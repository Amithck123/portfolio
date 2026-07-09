import { motion } from "framer-motion";
import { Download } from "lucide-react";

const stats = [
  { number: "10+", title: "Projects Completed" },
  { number: "15+", title: "Technologies" },
  { number: "100%", title: "Passion for Coding" },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 lg:px-16 max-w-7xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <h2 className="text-5xl font-bold text-center mb-5">
          About <span className="text-blue-500">Me</span>
        </h2>

        <p className="text-center text-gray-400 max-w-3xl mx-auto mb-16">
          Passionate Full Stack Developer specializing in MERN Stack and Java.
          I enjoy building scalable web applications with modern UI and secure
          backend architecture.
        </p>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}

          <motion.div
            initial={{ x: -80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative">

              <div className="absolute inset-0 bg-blue-500 blur-[120px] opacity-20 rounded-full"></div>

              <img
                src="/images/Profile.png"
                alt="Amith"
                className="relative w-80 rounded-3xl border border-white/10 shadow-2xl"
              />

            </div>
          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ x: 80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-4xl font-bold mb-6">
              Full Stack Developer
            </h3>

            <p className="text-gray-300 leading-8 mb-6">
              I'm Amith C K, a passionate Full Stack Developer with experience
              building modern web applications using React.js, Node.js,
              Express.js, MongoDB, Java and Spring Boot.
            </p>

            <p className="text-gray-300 leading-8 mb-10">
              I enjoy solving real-world problems through clean code,
              responsive design, secure authentication, and scalable backend
              systems. My goal is to become a Software Engineer at a
              product-based company.
            </p>

            <div className="grid grid-cols-3 gap-5 mb-10">

              {stats.map((item) => (

                <motion.div
                  whileHover={{
                    scale:1.05,
                    y:-5
                  }}
                  key={item.title}
                  className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center backdrop-blur-xl"
                >

                  <h4 className="text-3xl font-bold text-blue-500">
                    {item.number}
                  </h4>

                  <p className="text-gray-400 mt-2 text-sm">
                    {item.title}
                  </p>

                </motion.div>

              ))}

            </div>

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl transition"
            >
              <Download size={20}/>
              Download Resume
            </a>

          </motion.div>

        </div>

      </motion.div>
    </section>
  );
}
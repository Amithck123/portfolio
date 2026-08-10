import { motion } from "framer-motion";
import {
  Github,
  ExternalLink,
  Code2,
  Database,
  Globe,
} from "lucide-react";

const projects = [
  {
    title: "Job Portal",
    image: "/images/Jobportal 1.jpeg",
    description:
      "A full-stack MERN Job Portal with authentication, recruiter dashboard, candidate dashboard, company management, job posting, job applications and role-based access control.",

    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Tailwind CSS",
    ],

    github: "https://github.com/Amithck123/job-portal",

    demo: "http://localhost:5175/",

    featured: true,
  },

  {
    title: "Medigrid-Ai",

    image: "/images/hospital.jpeg",

    description:
      "Hospital Management System developed using MERN Stack with patient records, appointment scheduling, doctor dashboard and secure authentication.",

    tech: [
      "React",
      "MongoDB",
      "Node",
      "Express",
      "RAG/Ai"
    ],

    github: "https://github.com/Amithck123/Medigrid-Ai-Implementation.git",

    demo: "https://medigrid-75gpueyxs-crazzey-s-projects.vercel.app/",
  },

  {
    title: "Chat-Bot",

    image: "/images/ChatBot.jpeg",

    description:
      "A Chatbot application built using React.js, Node.js, and MongoDB with AI/RAG integration for intelligent responses and user-friendly interface.",
    tech: [
      "React",
      "Node",
      "MongoDB",
      "AI/RAG",
    ],

    github: "https://github.com/Amithck123/chatbot.git",

    demo: "http://localhost:5173/",
  },

  {
    title: "Finoscale ",

    image: "/images/Finoscale.jpeg",

    description:
      "Designed and developed a React.js-based financial dashboard with responsive UI, reusable components, data visualization, and performance optimization for tracking key business metrics.",
    tech: [
      "React",
      "Node",
      "MongoDB",
    ],

    github: "https://github.com/Amithck123/finoscale-React.git",

    demo: "http://localhost:5174/",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-6 max-w-7xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .7 }}
        viewport={{ once: true }}
      >
        <h2 className="text-5xl font-bold text-center">
          Featured
          <span className="text-blue-500"> Projects</span>
        </h2>

        <p className="text-center text-gray-400 mt-5 mb-16 max-w-3xl mx-auto">
          Some of my recent full stack development projects built using
          React, Node.js, Express, MongoDB and Java.
        </p>

        <div className="grid lg:grid-cols-2 gap-10">

          {projects.map((project, index) => (

            <motion.div
              key={project.title}
              initial={{
                opacity:0,
                y:40
              }}
              whileInView={{
                opacity:1,
                y:0
              }}
              transition={{
                delay:index*0.15
              }}
              whileHover={{
                y:-10,
                scale:1.02
              }}
              viewport={{ once:true }}
              className="overflow-hidden rounded-3xl
              border border-white/10
              bg-white/5
              backdrop-blur-xl"
            >

              <div className="relative">

                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover"
                />

                {project.featured && (
                  <span className="absolute top-5 left-5 bg-blue-600 px-4 py-2 rounded-full text-sm font-semibold">
                    Featured
                  </span>
                )}

              </div>

              <div className="p-8">

                <h3 className="text-3xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-5 leading-8 text-gray-300">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3 mt-8">

                  {project.tech.map((tech) => (

                    <span
                      key={tech}
                      className="px-4 py-2 rounded-full
                      bg-slate-800
                      text-sm"
                    >
                      {tech}
                    </span>

                  ))}

                </div>

                <div className="flex gap-5 mt-8">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2
                    bg-blue-600
                    hover:bg-blue-700
                    px-6 py-3 rounded-xl transition"
                  >
                    <Github size={18} />
                    GitHub
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2
                    border border-white/20
                    hover:border-blue-500
                    px-6 py-3 rounded-xl transition"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-20">

          <div className="bg-white/5 p-8 rounded-3xl border border-white/10 text-center">
            <Code2 className="mx-auto mb-4 text-blue-400" size={40}/>
            <h3 className="text-2xl font-bold">Frontend</h3>
            <p className="mt-4 text-gray-400">
              React.js, Tailwind CSS, JavaScript, HTML5, CSS3
            </p>
          </div>

          <div className="bg-white/5 p-8 rounded-3xl border border-white/10 text-center">
            <Database className="mx-auto mb-4 text-green-400" size={40}/>
            <h3 className="text-2xl font-bold">Backend</h3>
            <p className="mt-4 text-gray-400">
              Node.js, Express.js, MongoDB, JWT Authentication
            </p>
          </div>

          <div className="bg-white/5 p-8 rounded-3xl border border-white/10 text-center">
            <Globe className="mx-auto mb-4 text-violet-400" size={40}/>
            <h3 className="text-2xl font-bold">Deployment</h3>
            <p className="mt-4 text-gray-400">
              GitHub, Vercel, Render, REST APIs
            </p>
          </div>

        </div>

      </motion.div>
    </section>
  );
}
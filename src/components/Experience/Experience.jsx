import { motion } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  Award,
  Code2,
} from "lucide-react";

const experiences = [
  {
    icon: <GraduationCap size={24} />,
    title: "Bachelor of Engineering",
    company: "Electronics and Communication Engineering",
    duration: "2023 - 2025",
    description:
      "Electronics and Communication Engineering. Focused on student skilled in circuit design, embedded systems, and hardware-software integration. Stack Development.",
  },

  {
    icon: <Code2 size={24} />,
    title: "Full Stack Developer",
    company: "Personal Projects",
    duration: "2024 - Present",
    description:
      "Built multiple MERN Stack applications including Job Portal, Hospital Management System, Blood Bank Management System and Todo Application using React, Node.js, Express and MongoDB.",
  },

  {
    icon: <Briefcase size={24} />,
    title: "Backend Development",
    company: "Node.js • Express.js • MongoDB",
    duration: "2024 - Present",
    description:
      "Designed REST APIs, JWT Authentication, Role-Based Access Control, CRUD operations and secure backend architecture.",
  },

  {
    icon: <Award size={24} />,
    title: "Career Goal",
    company: "Full Stack Software Engineer",
    duration: "Future",
    description:
      "Seeking opportunities to build scalable products, solve challenging engineering problems and contribute to modern software teams.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 px-6 max-w-7xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .7 }}
        viewport={{ once: true }}
      >
        <h2 className="text-5xl font-bold text-center mb-5">
          Experience &
          <span className="text-blue-500"> Journey</span>
        </h2>

        <p className="text-center text-gray-400 max-w-3xl mx-auto mb-20">
          My learning journey and development experience as a Full Stack Developer.
        </p>

        <div className="relative">

          {/* Timeline */}

          <div className="absolute left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-violet-500 to-cyan-400 rounded-full" />

          <div className="space-y-12">

            {experiences.map((item, index) => (

              <motion.div
                key={index}
                initial={{
                  opacity:0,
                  x:-60
                }}
                whileInView={{
                  opacity:1,
                  x:0
                }}
                transition={{
                  duration:.6,
                  delay:index*.15
                }}
                viewport={{ once:true }}
                className="relative flex items-start gap-8"
              >

                {/* Icon */}

                <div className="relative z-10 w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center shadow-lg">

                  {item.icon}

                </div>

                {/* Card */}

                <motion.div
                  whileHover={{
                    scale:1.02,
                    y:-5
                  }}
                  className="flex-1 rounded-3xl
                  border border-white/10
                  bg-white/5
                  backdrop-blur-xl
                  p-8"
                >

                  <div className="flex flex-col lg:flex-row lg:justify-between">

                    <div>

                      <h3 className="text-2xl font-bold">
                        {item.title}
                      </h3>

                      <p className="text-blue-400 mt-2">
                        {item.company}
                      </p>

                    </div>

                    <span className="mt-3 lg:mt-0 text-gray-400">
                      {item.duration}
                    </span>

                  </div>

                  <p className="mt-6 leading-8 text-gray-300">
                    {item.description}
                  </p>

                </motion.div>

              </motion.div>

            ))}

          </div>

        </div>
      </motion.div>
    </section>
  );
}
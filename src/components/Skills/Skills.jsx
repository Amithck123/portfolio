import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaJava,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";

import {
  SiJavascript,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiMysql,
  SiSpringboot,
  SiPostman,
} from "react-icons/si";

const skills = [
  {
    name: "React.js",
    icon: <FaReact size={42} className="text-cyan-400" />,
    level: 95,
  },
  {
    name: "JavaScript",
    icon: <SiJavascript size={42} className="text-yellow-400" />,
    level: 92,
  },
  {
    name: "Node.js",
    icon: <FaNodeJs size={42} className="text-green-500" />,
    level: 90,
  },
  {
    name: "Express.js",
    icon: <SiExpress size={42} className="text-gray-300" />,
    level: 88,
  },
  {
    name: "MongoDB",
    icon: <SiMongodb size={42} className="text-green-400" />,
    level: 90,
  },
  {
    name: "Java",
    icon: <FaJava size={42} className="text-red-500" />,
    level: 85,
  },
  {
    name: "Spring Boot",
    icon: <SiSpringboot size={42} className="text-green-500" />,
    level: 80,
  },
  {
    name: "MySQL",
    icon: <SiMysql size={42} className="text-blue-400" />,
    level: 85,
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss size={42} className="text-cyan-300" />,
    level: 95,
  },
  {
    name: "HTML5",
    icon: <FaHtml5 size={42} className="text-orange-500" />,
    level: 95,
  },
  {
    name: "CSS3",
    icon: <FaCss3Alt size={42} className="text-blue-500" />,
    level: 92,
  },
  {
    name: "Git & GitHub",
    icon: (
      <div className="flex gap-2">
        <FaGitAlt size={34} className="text-orange-500" />
        <FaGithub size={34} />
      </div>
    ),
    level: 88,
  },
  {
    name: "Postman",
    icon: <SiPostman size={42} className="text-orange-400" />,
    level: 85,
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 px-6 max-w-7xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-5xl font-bold text-center mb-5">
          Technical <span className="text-blue-500">Skills</span>
        </h2>

        <p className="text-center text-gray-400 max-w-3xl mx-auto mb-16">
          Technologies and tools I use to build scalable,
          secure and modern web applications.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {skills.map((skill, index) => (

            <motion.div
              key={skill.name}
              initial={{ opacity:0, y:40 }}
              whileInView={{ opacity:1, y:0 }}
              transition={{
                delay:index*0.05,
                duration:.5
              }}
              whileHover={{
                scale:1.05,
                y:-8
              }}
              viewport={{ once:true }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6"
            >

              <div className="flex justify-center mb-5">
                {skill.icon}
              </div>

              <h3 className="text-xl font-semibold text-center mb-5">
                {skill.name}
              </h3>

              <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">

                <motion.div
                  initial={{ width:0 }}
                  whileInView={{
                    width:`${skill.level}%`
                  }}
                  transition={{
                    duration:1.2
                  }}
                  viewport={{ once:true }}
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
                />

              </div>

              <p className="mt-3 text-center text-gray-400">
                {skill.level}%
              </p>

            </motion.div>

          ))}

        </div>
      </motion.div>
    </section>
  );
}
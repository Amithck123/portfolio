import { motion } from "framer-motion";
import {
  GraduationCap,
  School,
  BookOpen,
  Award,
} from "lucide-react";

const education = [
  {
    icon: <GraduationCap size={24} />,
    title: "Bachelor of Engineering",
    institute: "Electronics and Communication Engineering",
    duration: "2023 - 2025",
    grade: "CGPA: 7.7 / 10 CGPA",
    description:
      " Electronics and Communication Engineering. Focused on student skilled in circuit design, embedded systems, and hardware-software integration. Stack Development.",
  },

  {
    icon: <School size={24} />,
    title: "Diploma In Electronics & Communication",
    institute: "C B Kolli Polytechnic College",
    duration: "2019 - 2022",
    grade: "Percentage: 72%",
    description:
      " skilled in circuit design, embedded systems, and telecommunications. Passionate about integrating hardware architectures with smart software solutions to build future-proof technological applications.",
  },

  {
    icon: <BookOpen size={24} />,
    title: "SSLC",
    institute: "Cambridge Public School",
    duration: "2015 - 2019",
    grade: "Percentage: 6.2 CGPA",
    description:
      "Completed secondary education with excellent academic performance and active participation in technical activities.",
  },
];

const certifications = [
  "Full Stack Web Development",
  "Java Programming",
  "React.js Development",
  "Node.js & Express",
  "MongoDB",
  "SQL & Database Management",
  " OCI Foundational Associate — Oracle",
];

export default function Education() {
  return (
    <section
      id="education"
      className="py-24 px-6 max-w-7xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .7 }}
        viewport={{ once: true }}
      >
        <h2 className="text-5xl font-bold text-center mb-5">
          Education &
          <span className="text-blue-500"> Certifications</span>
        </h2>

        <p className="text-center text-gray-400 max-w-3xl mx-auto mb-16">
          Academic background and professional learning journey.
        </p>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* LEFT */}

          <div className="space-y-8">

            {education.map((item, index) => (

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
                whileHover={{
                  scale:1.02,
                  y:-5
                }}
                className="bg-white/5
                backdrop-blur-xl
                border border-white/10
                rounded-3xl
                p-8"
              >

                <div className="flex items-center gap-4">

                  <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center">

                    {item.icon}

                  </div>

                  <div>

                    <h3 className="text-2xl font-bold">
                      {item.title}
                    </h3>

                    <p className="text-blue-400">
                      {item.institute}
                    </p>

                  </div>

                </div>

                <div className="mt-6 flex justify-between text-gray-400">

                  <span>{item.duration}</span>

                  <span>{item.grade}</span>

                </div>

                <p className="mt-6 text-gray-300 leading-8">
                  {item.description}
                </p>

              </motion.div>

            ))}

          </div>

          {/* RIGHT */}

          <motion.div
            initial={{
              opacity:0,
              x:60
            }}
            whileInView={{
              opacity:1,
              x:0
            }}
            transition={{
              duration:.7
            }}
            viewport={{ once:true }}
            className="bg-white/5
            backdrop-blur-xl
            border border-white/10
            rounded-3xl
            p-10"
          >

            <div className="flex items-center gap-4 mb-8">

              <div className="w-12 h-12 rounded-full bg-violet-600 flex items-center justify-center">

                <Award />

              </div>

              <h3 className="text-3xl font-bold">
                Certifications
              </h3>

            </div>

            <div className="space-y-5">

              {certifications.map((cert,index)=>(

                <motion.div
                  key={index}
                  whileHover={{
                    x:10
                  }}
                  className="flex items-center gap-4
                  bg-slate-800/40
                  rounded-xl
                  p-4"
                >

                  <div className="w-3 h-3 rounded-full bg-blue-500"/>

                  <span>{cert}</span>

                </motion.div>

              ))}

            </div>

          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}
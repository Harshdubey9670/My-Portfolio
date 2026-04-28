"use client";

import { motion } from "framer-motion";
import { FaJava, FaReact, FaGithub } from "react-icons/fa";
import { SiTypescript, SiSpringboot, SiFlutter, SiMongodb } from "react-icons/si";
import { TbApi } from "react-icons/tb";

const skills = [
  { name: "Java", icon: FaJava, color: "text-orange-500" },
  { name: "TypeScript", icon: SiTypescript, color: "text-blue-500" },
  { name: "SpringBoot", icon: SiSpringboot, color: "text-green-500" },
  { name: "React.js", icon: FaReact, color: "text-blue-400" },
  { name: "Flutter", icon: SiFlutter, color: "text-cyan-400" },
  { name: "REST API", icon: TbApi, color: "text-purple-400" },
  { name: "MongoDB", icon: SiMongodb, color: "text-green-600" },
  { name: "Git/GitHub", icon: FaGithub, color: "text-white" },
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white">
            My <span className="text-primary">Skills</span>
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.05 }}
              className="glass rounded-2xl p-8 flex flex-col items-center justify-center gap-4 transition-all hover:bg-white/10 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)] border-t border-white/5"
            >
              <skill.icon className={`text-6xl ${skill.color}`} />
              <h3 className="text-lg font-medium text-white">{skill.name}</h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -z-10" />
    </section>
  );
}

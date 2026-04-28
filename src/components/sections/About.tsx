"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-8">
            About <span className="text-primary">Me</span>
          </h2>
          
          <div className="glass p-8 md:p-12 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-primary to-secondary"></div>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed text-left">
              Aspiring Full Stack Developer with hands-on knowledge of HTML, CSS, JavaScript, React, Node.js, and database management. Seeking an opportunity to apply development skills, learn industry practices, and contribute to innovative projects.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

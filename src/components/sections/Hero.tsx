"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaJava, FaReact, FaNodeJs } from "react-icons/fa";
import { SiTypescript, SiFlutter, SiMongodb } from "react-icons/si";

export default function Hero() {
  const floatAnimation = {
    y: ["-10px", "10px", "-10px"],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <h2 className="text-xl md:text-2xl text-primary font-medium mb-2">Hi, it's me</h2>
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-white mb-6">
            Harsh Dubey<span className="text-primary">.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-lg leading-relaxed">
            Software Engineer by Passion,<br />
            <span className="text-white">Developer by Profession.</span>
          </p>
          <div className="flex space-x-4">
            <a
              href="#contact"
              className="bg-primary hover:bg-blue-600 text-white px-8 py-3 rounded-full text-lg font-medium transition-all transform hover:-translate-y-1 shadow-[0_0_20px_rgba(59,130,246,0.4)]"
            >
              Contact Me
            </a>
          </div>
        </motion.div>

        {/* Right Content / Avatar Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative h-[400px] lg:h-[600px] flex justify-center items-center"
        >
          {/* Main Image Placeholder */}
          <div className="relative w-72 h-72 lg:w-96 lg:h-96 rounded-full glass flex items-center justify-center shadow-[0_0_50px_rgba(59,130,246,0.15)] z-10">
            {/* The user can drop their image at public/profile.png */}
            <div className="text-center p-8">
              <span className="text-gray-500 text-sm">Replace with your photo at public/profile.png</span>
            </div>
            {/* Uncomment when image is ready:
            <Image
              src="/profile.png"
              alt="Harsh Dubey Avatar"
              fill
              className="object-cover rounded-full"
            />
            */}
          </div>

          {/* Floating Icons */}
          <motion.div animate={floatAnimation} className="absolute top-[10%] right-[10%] text-5xl text-blue-400 opacity-80 z-20">
            <FaReact />
          </motion.div>
          <motion.div animate={floatAnimation} transition={{ delay: 1, duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-[20%] right-[5%] text-5xl text-blue-500 opacity-80 z-20">
            <SiTypescript />
          </motion.div>
          <motion.div animate={floatAnimation} transition={{ delay: 2, duration: 5, repeat: Infinity, ease: "easeInOut" }} className="absolute top-[20%] left-[5%] text-5xl text-orange-500 opacity-80 z-20">
            <FaJava />
          </motion.div>
          <motion.div animate={floatAnimation} transition={{ delay: 1.5, duration: 4.5, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-[10%] left-[10%] text-5xl text-green-500 opacity-80 z-20">
            <SiMongodb />
          </motion.div>
          <motion.div animate={floatAnimation} transition={{ delay: 0.5, duration: 3.5, repeat: Infinity, ease: "easeInOut" }} className="absolute top-[-5%] left-[40%] text-5xl text-cyan-400 opacity-80 z-20">
            <SiFlutter />
          </motion.div>
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] -z-10" />
    </section>
  );
}

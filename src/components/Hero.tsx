/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowRight, Download } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative pt-20 pb-20 overflow-hidden min-h-screen flex items-center">
      <div className="section-container grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <h3 className="text-accent font-medium tracking-widest text-sm uppercase">Hello. I am Yash Patidar</h3>
            <h1 className="text-6xl md:text-7xl font-extrabold leading-[1.1] tracking-tight">
              Web <br />
              <span className="text-slate-400">Developer</span>
            </h1>
            <p className="text-slate-400 text-lg max-w-lg leading-relaxed">
              Creating responsive and user-friendly websites using modern web technologies and clean code practices.
            </p>
          </div>

          <div className="flex gap-4">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-full font-semibold transition-all shadow-lg shadow-accent/20"
              id="hero-contact-btn"
            >
              Got a project?
            </motion.a>
            <motion.a
              href="/resume"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border border-slate-700 hover:bg-slate-800 text-white px-8 py-4 rounded-full font-semibold transition-all"
              id="hero-resume-btn"
            >
              My Resume
            </motion.a>
          </div>


        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex items-center justify-center h-full"
        >
          <div className="absolute w-[450px] h-[450px] bg-accent/10 rounded-full blur-3xl"></div>
          <div className="relative w-full max-w-[400px] h-[500px] bg-slate-800/50 border border-white/10 rounded-[40px] overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary-bg"></div>
            <img 
              src="https://i.ibb.co/x8dQ8KjH/Whats-App-Image-2026-04-26-at-2-43-51-PM-2.jpg" 
              alt="Yash Patidar"
              className="w-full h-full object-cover opacity-90 transition-opacity hover:opacity-100"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-x-8 bottom-8 z-10 bg-slate-900/80 backdrop-blur-md p-6 rounded-2xl border border-white/5">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold">Latest Milestone</h3>
                <span className="text-[10px] bg-accent/20 text-accent px-2 py-1 rounded-md uppercase font-bold tracking-tighter">New</span>
              </div>
              <p className="text-sm text-slate-400">Currently working on Generative AI projects, building intelligent applications using modern AI tools and APIs.</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tech Stack Marquee-like section or list */}
      <div className="absolute bottom-10 left-0 w-full overflow-hidden">
        <div className="flex whitespace-nowrap gap-12 opacity-20 hover:opacity-50 transition-opacity">
          {["HTML5", "CSS3", "Javascript", "Node.js", "React", "Git", "Github", "TypeScript", "Tailwind"].map((tech) => (
            <span key={tech} className="text-2xl font-display font-bold tracking-widest uppercase">{tech}</span>
          ))}
          {["HTML5", "CSS3", "Javascript", "Node.js", "React", "Git", "Github", "TypeScript", "Tailwind"].map((tech) => (
            <span key={tech + "-dup"} className="text-2xl font-display font-bold tracking-widest uppercase">{tech}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

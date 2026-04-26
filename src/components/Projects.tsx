/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Interview-AI",
    description: "A comprehensive AI-driven interview preparation platform that helps users practice and refine their technical and soft skills.",
    tags: ["HTML", "CSS", "JAVASCRIPT", "REACT.JS", "NODE.JS", "MONGODB"],
    image: "https://i.ibb.co/2YtdFmgc/Screenshot-39.png",
    github: "https://github.com/Y-A-S-H-0-6/Interview-ai",
    live: "https://interview-ai-frontend-vyb2.onrender.com"
  },
  {
    title: "Invoice Management app",
    description: "An invoice management app for creating, managing, and tracking invoices with automatic calculations and a clean user interface.",
    tags: ["HTML", "CSS", "JS", "REACT.JS", "NODE.JS", "MONGODB"],
    image: "https://i.ibb.co/Df8FjHgV/Screenshot-40.png",
    github: "https://github.com/Y-A-S-H-0-6/Invoice-generator-app",
    live: "https://invoice-generator-app-frontend.onrender.com"
  },
  {
    title: "Employee Management App",
    description: "A comprehensive management system built to streamline employee records, track performance, and handle organizational hierarchies efficiently.",
    tags: ["HTML", "CSS", "REACT.JS", "MYSQL", "NODE.JS"],
    image: "https://i.ibb.co/vC44g2gC/Screenshot-42.png",
    github: "https://github.com/Y-A-S-H-0-6/Employee-Task-Manager",
    live: "#"
  },
  {
    title: "Image Search App",
    description: "A powerful image search engine that allows users to search for high-quality images using the Unsplash API with a clean and responsive interface.",
    tags: ["HTML", "CSS", "JS", "API"],
    image: "https://i.ibb.co/HfVY6J9X/Screenshot-43.png",
    github: "https://github.com/Y-A-S-H-0-6/Image-Search-App",
    live: "https://image-search-app-ig7y.vercel.app"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="pt-12 pb-24">
      <div className="section-container">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-display font-black mb-6"
          >
            Projects
          </motion.h2>
          <div className="w-16 h-1 bg-accent mx-auto" />
        </div>

        <div className="space-y-32">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
            >
              {/* Project Content */}
              <div className="flex-1 space-y-6">
                <h3 className="text-3xl md:text-4xl font-display font-bold">{project.title}</h3>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] text-slate-400 border border-slate-700 px-2.5 py-1 rounded-md uppercase font-bold tracking-tight">
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="text-slate-400 text-lg leading-relaxed">
                  {project.description}
                </p>

                <div className="flex gap-4 pt-4">
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-accent hover:bg-accent-hover text-white px-8 py-3.5 rounded-full font-semibold transition-all shadow-lg shadow-accent/20"
                  >
                    View Github
                  </a>
                  <a 
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-slate-700 hover:bg-slate-800 text-white px-8 py-3.5 rounded-full font-semibold transition-all flex items-center gap-2"
                  >
                    Live Preview <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Project Image */}
              <div className="flex-1 relative group w-full">
                <div className="absolute inset-0 bg-accent/20 rounded-[40px] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative overflow-hidden rounded-[40px] border border-white/10 aspect-video bg-slate-800/50">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-contain grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-60 group-hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-bg/80 via-transparent to-transparent" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Laptop, Smartphone, Globe } from "lucide-react";

export default function ExpertiseAbout() {
  const services = [
    {
      title: "Website Development",
      icon: <Laptop className="w-6 h-6" />,
      description: "Building responsive and performant web applications using modern frameworks."
    },
    {
      title: "App Development",
      icon: <Smartphone className="w-6 h-6" />,
      description: "Creating cross-platform mobile experiences with clear and intuitive UIs."
    },
    {
      title: "Website Hosting",
      icon: <Globe className="w-6 h-6" />,
      description: "Managing cloud infrastructure and ensuring high availability for your products."
    }
  ];

  const stats = [
    { label: "Projects Built", value: "10", suffix: "+" },
    { label: "Technologies Learned", value: "6", suffix: "+" },
    { label: "Hands-on Practice", value: "1", suffix: "+ Year" },
  ];

  return (
    <section className="section-container flex flex-col gap-24">
      {/* Expertise & Call to Action Bar */}
      <div className="grid lg:grid-cols-12 gap-8 pt-8 border-t border-white/5">
        <div className="lg:col-span-4 space-y-6">
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Expertise</h4>
          <ul className="space-y-4">
            {services.map((service, index) => (
              <li key={index} className="flex items-center gap-4 group cursor-default">
                <div className={`w-1 h-5 rounded-full transition-colors duration-300 ${index === 0 ? 'bg-accent' : 'bg-slate-800'}`}></div>
                <span className={`text-sm font-medium transition-colors ${index === 0 ? 'text-white' : 'text-slate-500'}`}>
                  {service.title}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-8 bg-slate-800/30 rounded-3xl p-8 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h4 className="text-2xl font-bold mb-2">Have a project? Let's talk!</h4>
            <p className="text-sm text-slate-400">I'm currently available for freelance work and full-time roles.</p>
          </div>
          <div className="flex items-center gap-6 self-end md:self-center">
            <div className="text-right hidden sm:block">
              <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Email me at</p>
              <p className="text-sm font-bold text-accent">yashpatidar862@gmail.com</p>
            </div>
            <a href="#contact" className="w-12 h-12 bg-accent rounded-full flex items-center justify-center hover:bg-accent-hover transition-colors shadow-lg shadow-accent/20">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
            </a>
          </div>
        </div>
      </div>

      {/* About Me Section (Keeping original content but refining style) */}
      <motion.div
        id="about"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="grid lg:grid-cols-2 gap-16 items-center"
      >
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-display font-black leading-tight">
            The story behind <br/> the <span className="text-accent underline decoration-4 underline-offset-8 italic">code.</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            My journey into development began with a strong interest in technology and how things work on the web. As I explored more, I started building projects using JavaScript, React, and backend tools. This process made me realize how much I enjoy creating things from scratch and constantly learning new concepts.
          </p>
        </div>
        
        <div className="bg-slate-800/20 p-10 rounded-[40px] border border-white/5">
           <div className="grid grid-cols-1 gap-12">
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center justify-between border-b border-white/5 pb-6 last:border-0 last:pb-0">
                  <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">{stat.label}</div>
                  <div className="text-4xl font-display font-black text-white">
                    {stat.value}<span className="text-accent">{stat.suffix}</span>
                  </div>
                </div>
              ))}
           </div>
        </div>
      </motion.div>
    </section>
  );
}

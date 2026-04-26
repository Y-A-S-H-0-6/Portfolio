/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 border-t border-white/5">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="w-20 h-1 bg-accent" />
            <h2 className="text-4xl md:text-6xl font-display font-black leading-tight">
              Have a project? <br />
              <span className="text-accent underline decoration-4 underline-offset-8">Let's talk!</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-md leading-relaxed">
              I'm currently available for freelance work and full-time positions. If you have a project that needs some creative injection, that's where I come in!
            </p>
            
            <div className="pt-8">
               <div className="space-y-1">
                 <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-2">Email me at</p>
                 <p className="text-2xl font-bold text-accent">yashpatidar862@gmail.com</p>
               </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10 bg-slate-800/30 p-10 rounded-[40px] border border-white/5 backdrop-blur-md shadow-2xl"
          >
            <div className="relative group">
              <input 
                type="text" 
                id="name"
                placeholder=" "
                className="w-full bg-transparent border-b border-slate-700 py-4 text-white outline-none focus:border-accent transition-colors peer"
                required
              />
              <label 
                htmlFor="name"
                className="absolute left-0 top-4 text-slate-500 transition-all peer-focus:-top-6 peer-focus:text-accent peer-focus:text-xs peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:text-accent peer-[:not(:placeholder-shown)]:text-xs font-bold uppercase tracking-widest"
              >
                Name
              </label>
            </div>

            <div className="relative group">
              <input 
                type="email" 
                id="email"
                placeholder=" "
                className="w-full bg-transparent border-b border-slate-700 py-4 text-white outline-none focus:border-accent transition-colors peer"
                required
              />
              <label 
                htmlFor="email"
                className="absolute left-0 top-4 text-slate-500 transition-all peer-focus:-top-6 peer-focus:text-accent peer-focus:text-xs peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:text-accent peer-[:not(:placeholder-shown)]:text-xs font-bold uppercase tracking-widest"
              >
                Email
              </label>
            </div>

            <div className="relative group">
              <textarea 
                id="message"
                placeholder=" "
                rows={3}
                className="w-full bg-transparent border-b border-slate-700 py-4 text-white outline-none focus:border-accent transition-colors peer resize-none"
                required
              />
              <label 
                htmlFor="message"
                className="absolute left-0 top-4 text-slate-500 transition-all peer-focus:-top-6 peer-focus:text-accent peer-focus:text-xs peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:text-accent peer-[:not(:placeholder-shown)]:text-xs font-bold uppercase tracking-widest"
              >
                Message
              </label>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-accent hover:bg-accent-hover text-white py-5 rounded-full font-bold flex items-center justify-center gap-3 transition-all shadow-lg shadow-accent/20"
            >
              Send Message <Send className="w-5 h-5" />
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socials = [
    { icon: <Mail className="w-5 h-5" />, href: "mailto:yashpatidar862@gmail.com", label: "Email" },
    { icon: <Github className="w-5 h-5" />, href: "https://github.com/Y-A-S-H-0-6", label: "GitHub" },
    { icon: <Linkedin className="w-5 h-5" />, href: "https://www.linkedin.com/in/yashpatidar06", label: "LinkedIn" },
  ];

  return (
    <footer className="px-12 py-10 border-t border-white/5 bg-primary-bg/50 flex flex-col md:flex-row justify-end items-center text-[11px] text-slate-500 uppercase tracking-widest font-semibold gap-6">
      
      <div className="flex gap-8">
        {socials.map((social, index) => (
          <a
            key={index}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            {social.label}
          </a>
        ))}
      </div>
    </footer>
  );
}

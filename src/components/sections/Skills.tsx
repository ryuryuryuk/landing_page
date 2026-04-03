"use client";

import { motion } from "framer-motion";
import ScrollReveal from "../ui/ScrollReveal";

const skills = [
  { name: "Next.js", icon: "▲" },
  { name: "React", icon: "⚛" },
  { name: "TypeScript", icon: "TS" },
  { name: "Tailwind CSS", icon: "🎨" },
  { name: "Supabase", icon: "⚡" },
  { name: "Python", icon: "🐍" },
  { name: "OpenAI API", icon: "🤖" },
  { name: "Vercel", icon: "▲" },
  { name: "Git", icon: "📦" },
  { name: "Figma", icon: "🎯" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-[120px]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-[60px]">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="font-jetbrains text-xs tracking-[2px] uppercase text-accent mb-4">
              Tech Stack
            </p>
            <h2 className="font-outfit font-bold text-[28px] md:text-[36px] tracking-tight text-text-primary mb-3">
              주로 사용하는 기술들
            </h2>
          </div>
        </ScrollReveal>

        <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
          {skills.map((skill, i) => (
            <ScrollReveal key={skill.name} delay={i * 0.05}>
              <motion.div
                whileHover={{ y: -2 }}
                className="flex items-center gap-3 bg-bg-secondary border border-bg-elevated px-5 py-3 rounded-xl cursor-default transition-all hover:border-accent hover:shadow-[0_0_20px_rgba(99,102,241,0.12)]"
              >
                <span className="text-lg">{skill.icon}</span>
                <span className="font-jetbrains text-sm text-text-secondary">
                  {skill.name}
                </span>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

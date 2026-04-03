"use client";

import { motion } from "framer-motion";
import ScrollReveal from "../ui/ScrollReveal";

const tags = [
  "Next.js",
  "TypeScript",
  "AI / GPT",
  "교육",
  "풀스택",
  "콘텐츠",
];

const stats = [
  { value: "1", label: "운영 중인 서비스" },
  { value: "N+", label: "과외 수강생" },
  { value: "CS", label: "전공" },
  { value: "∞", label: "만들고 싶은 것들" },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-[120px]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-[60px]">
        <ScrollReveal>
          <p className="font-jetbrains text-xs tracking-[2px] uppercase text-accent mb-4">
            About
          </p>
        </ScrollReveal>

        <div className="flex flex-col md:flex-row gap-12 md:gap-16">
          {/* Left - Text */}
          <div className="flex-1">
            <ScrollReveal>
              <h2 className="font-outfit font-bold text-[28px] md:text-[36px] tracking-tight text-text-primary mb-8">
                만드는 걸 좋아하는 사람
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="space-y-4 text-[15px] text-text-secondary leading-[1.8]">
                <p>
                  컴퓨터공학을 전공하고 있는 학생이자, 사주비서의 창업자입니다.
                  기술로 사람들에게 가치를 전달하는 일에 관심이 많습니다.
                </p>
                <p>
                  AI 기반 서비스를 직접 기획하고 개발하면서, 동시에
                  프로그래밍을 처음 배우는 분들에게 코딩을 가르치고 있습니다.
                  만드는 것과 알려주는 것, 두 가지 모두 좋아합니다.
                </p>
                <p>
                  유튜브에서는 개발 과정, 공부, 일상을 기록하며 같은
                  길을 걷는 분들과 소통하고 있습니다.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="flex flex-wrap gap-2 mt-8">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-jetbrains text-xs text-text-tertiary bg-bg-card border border-bg-elevated px-3 py-1.5 rounded-lg transition-all hover:border-accent hover:shadow-[0_0_12px_rgba(99,102,241,0.15)] cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Right - Stats */}
          <div className="grid grid-cols-2 gap-4 md:w-[280px] self-start">
            {stats.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={0.1 + i * 0.05}>
                <motion.div
                  whileHover={{ y: -2 }}
                  className="bg-bg-secondary border border-bg-elevated rounded-2xl p-5 text-center transition-colors hover:border-accent/30"
                >
                  <div className="font-outfit font-[800] text-3xl md:text-4xl bg-gradient-to-r from-accent via-[#8B5CF6] to-[#A78BFA] bg-clip-text text-transparent mb-1">
                    {stat.value}
                  </div>
                  <div className="font-jetbrains text-[11px] text-text-tertiary tracking-wide">
                    {stat.label}
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

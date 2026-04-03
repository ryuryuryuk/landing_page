"use client";

import { motion } from "framer-motion";
import ScrollReveal from "../ui/ScrollReveal";
import { ExternalLink } from "lucide-react";

interface ProjectCard {
  category: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  isExternal: boolean;
  featured?: boolean;
}

const projects: ProjectCard[] = [
  {
    category: "🤖 AI / 창업 / 풀스택",
    title: "사주비서",
    description:
      "AI 기반 한국 전통 사주 분석 서비스. Next.js + Supabase + GPT-4o로 구축한 SaaS. 무료 상담부터 프리미엄 리포트까지.",
    cta: "sajubiseo.kr 방문하기",
    href: "https://sajubiseo.kr",
    isExternal: true,
    featured: true,
  },
  {
    category: "📚 교육 / 멘토링",
    title: "프로그래밍 과외",
    description:
      "CS 전공 기반 1:1 프로그래밍 과외. 기초부터 실전 프로젝트까지. Python, Java, 웹 개발 등.",
    cta: "문의하기",
    href: "#contact",
    isExternal: false,
  },
  {
    category: "⚡ 개발 / 사이드 프로젝트",
    title: "Dev Projects",
    description:
      "다양한 사이드 프로젝트를 만들고 있습니다. 웹 앱, 자동화 도구, 실험적인 것들까지.",
    cta: "GitHub 보기",
    href: "https://github.com",
    isExternal: true,
  },
  {
    category: "🎬 콘텐츠 / 크리에이터",
    title: "YouTube",
    description: "개발, 공부, 일상을 기록합니다. 같은 길을 걷는 분들과 소통하는 채널.",
    cta: "채널 방문하기",
    href: "https://youtube.com",
    isExternal: true,
  },
];

function Card({ project, index }: { project: ProjectCard; index: number }) {
  const handleClick = () => {
    if (project.isExternal) {
      window.open(project.href, "_blank", "noopener,noreferrer");
    } else {
      const el = document.querySelector(project.href);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <ScrollReveal delay={index * 0.1}>
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className={`group bg-bg-secondary border border-bg-elevated rounded-[18px] p-8 h-full cursor-pointer transition-all duration-400 hover:border-accent hover:shadow-[0_20px_60px_rgba(0,0,0,0.3),0_0_40px_rgba(99,102,241,0.15)] ${
          project.featured ? "md:row-span-1" : ""
        }`}
        onClick={handleClick}
      >
        {/* Category tag */}
        <span className="inline-block font-jetbrains text-[11px] tracking-wider uppercase bg-accent-subtle text-accent px-3 py-1 rounded-md mb-5">
          {project.category}
        </span>

        {/* Title */}
        <h3 className="font-outfit font-bold text-[22px] text-text-primary mb-3">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-[14px] text-text-secondary leading-[1.7] mb-6">
          {project.description}
        </p>

        {/* Screenshot area for featured card */}
        {project.featured && (
          <div className="relative w-full h-[180px] bg-bg-card rounded-xl mb-6 overflow-hidden border border-bg-elevated flex items-center justify-center">
            <span className="text-text-muted text-sm">스크린샷 / 목업 이미지</span>
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-bg-secondary to-transparent" />
          </div>
        )}

        {/* CTA */}
        <span className="inline-flex items-center gap-2 text-accent text-[14px] font-medium group-hover:gap-3 transition-all">
          {project.cta}
          {project.isExternal ? (
            <ExternalLink size={14} />
          ) : (
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          )}
        </span>
      </motion.div>
    </ScrollReveal>
  );
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 md:py-[120px]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-[60px]">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="font-jetbrains text-xs tracking-[2px] uppercase text-accent mb-4">
              Projects
            </p>
            <h2 className="font-outfit font-bold text-[28px] md:text-[36px] tracking-tight text-text-primary">
              만들고 있는 것들
            </h2>
          </div>
        </ScrollReveal>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
          <div className="md:col-span-7">
            <Card project={projects[0]} index={0} />
          </div>
          <div className="md:col-span-5">
            <Card project={projects[1]} index={1} />
          </div>
          <div className="md:col-span-6">
            <Card project={projects[2]} index={2} />
          </div>
          <div className="md:col-span-6">
            <Card project={projects[3]} index={3} />
          </div>
        </div>
      </div>
    </section>
  );
}

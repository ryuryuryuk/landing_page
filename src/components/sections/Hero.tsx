"use client";

import { motion } from "framer-motion";

export default function Hero() {
  const handleClick = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background gradient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[10%] right-[10%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.1)_0%,transparent_70%)] animate-[pulse_20s_ease-in-out_infinite]" />
        <div className="absolute bottom-[20%] left-[5%] w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.06)_0%,transparent_70%)] animate-[pulse_25s_ease-in-out_infinite]" />
      </div>

      <div className="relative max-w-[1200px] mx-auto px-6 md:px-[60px] py-32 w-full">
        <div className="flex flex-col-reverse md:flex-row items-center md:items-start md:justify-between gap-12">
          {/* Text */}
          <motion.div
            className="flex flex-col items-center md:items-start text-center md:text-left max-w-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Eyebrow */}
            <span className="font-jetbrains text-[13px] text-accent tracking-wider mb-6">
              {"// CS Student × Developer × Creator"}
            </span>

            {/* Main title */}
            <h1 className="font-outfit font-[800] text-4xl md:text-6xl lg:text-[72px] leading-tight tracking-[-3px] mb-6">
              안녕하세요,
              <br />
              <span className="bg-gradient-to-r from-accent via-[#8B5CF6] to-[#A78BFA] bg-clip-text text-transparent">
                Kelly
              </span>
              입니다.
            </h1>

            {/* Tagline */}
            <p className="font-outfit font-light text-lg md:text-xl text-text-secondary leading-relaxed mb-10">
              개발하고, 가르치고, 만듭니다.
              <br />
              AI 서비스부터 교육까지 —
              <br />
              기술로 가치를 만드는 과정을 기록합니다.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button
                onClick={() => handleClick("#portfolio")}
                className="group bg-accent hover:bg-accent-hover text-white text-[15px] font-medium px-7 py-3.5 rounded-[10px] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(99,102,241,0.15)]"
              >
                프로젝트 보기{" "}
                <span className="inline-block transition-transform group-hover:translate-x-1">
                  →
                </span>
              </button>
              <button
                onClick={() => handleClick("#contact")}
                className="border border-bg-elevated text-text-primary text-[15px] font-medium px-7 py-3.5 rounded-[10px] transition-all hover:border-text-tertiary hover:-translate-y-0.5"
              >
                연락하기
              </button>
            </div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative"
          >
            <div className="w-[200px] h-[200px] md:w-[280px] md:h-[280px] rounded-3xl border border-bg-elevated bg-bg-secondary overflow-hidden flex items-center justify-center">
              {/* Placeholder - replace with actual image */}
              <div className="text-6xl md:text-8xl">👤</div>
            </div>

            {/* Floating badges */}
            <div className="hidden md:block absolute -left-4 top-8 bg-bg-card border border-bg-elevated rounded-xl px-3 py-2 text-xs font-jetbrains text-text-secondary animate-[float_3s_ease-in-out_infinite]">
              🚀 사주비서 운영 중
            </div>
            <div className="hidden md:block absolute -right-4 bottom-12 bg-bg-card border border-bg-elevated rounded-xl px-3 py-2 text-xs font-jetbrains text-text-secondary animate-[float_3s_ease-in-out_infinite_0.5s]">
              📚 CS 전공
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

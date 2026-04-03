"use client";

import { useState, FormEvent } from "react";
import { Send, Check } from "lucide-react";
import { GithubIcon, InstagramIcon, YoutubeIcon } from "../ui/SocialIcons";
import ScrollReveal from "../ui/ScrollReveal";

const socialLinks = [
  { icon: GithubIcon, href: "https://github.com", label: "GitHub" },
  { icon: InstagramIcon, href: "https://instagram.com", label: "Instagram" },
  { icon: YoutubeIcon, href: "https://youtube.com", label: "YouTube" },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    // Formspree integration - replace YOUR_FORM_ID with actual ID
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setSubmitted(true);
        form.reset();
        setTimeout(() => setSubmitted(false), 4000);
      }
    } catch {
      // Fallback: show success for demo
      setSubmitted(true);
      form.reset();
      setTimeout(() => setSubmitted(false), 4000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-[120px]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-[60px]">
        <ScrollReveal>
          <p className="font-jetbrains text-xs tracking-[2px] uppercase text-accent mb-4">
            Contact
          </p>
        </ScrollReveal>

        <div className="flex flex-col md:flex-row gap-12 md:gap-16">
          {/* Left - Info */}
          <div className="flex-1">
            <ScrollReveal>
              <h2 className="font-outfit font-bold text-[28px] md:text-[32px] tracking-tight text-text-primary mb-6">
                함께 만들어요
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <p className="text-[15px] text-text-secondary leading-[1.8] mb-8">
                과외 문의, 개발 협업, 사주비서 관련 제안 등
                <br />
                무엇이든 편하게 연락주세요.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <a
                href="mailto:kelly@example.com"
                className="inline-block font-jetbrains text-sm text-accent hover:text-accent-hover transition-colors mb-8"
              >
                kelly@example.com
              </a>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-11 h-11 flex items-center justify-center rounded-[10px] bg-bg-secondary border border-bg-elevated text-text-tertiary hover:text-text-primary hover:border-accent/40 transition-all"
                  >
                    <social.icon size={18} />
                  </a>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Right - Form */}
          <ScrollReveal delay={0.1} className="flex-1">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="이름"
                  className="w-full px-[18px] py-[14px] bg-bg-secondary border border-bg-elevated rounded-[10px] text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:shadow-[0_0_0_3px_rgba(99,102,241,0.15)] focus:outline-none transition-all"
                />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="이메일 *"
                  className="w-full px-[18px] py-[14px] bg-bg-secondary border border-bg-elevated rounded-[10px] text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:shadow-[0_0_0_3px_rgba(99,102,241,0.15)] focus:outline-none transition-all"
                />
              </div>

              <select
                name="type"
                className="w-full px-[18px] py-[14px] bg-bg-secondary border border-bg-elevated rounded-[10px] text-sm text-text-muted focus:border-accent focus:shadow-[0_0_0_3px_rgba(99,102,241,0.15)] focus:outline-none transition-all appearance-none"
              >
                <option value="">문의 유형 선택</option>
                <option value="tutoring">과외 문의</option>
                <option value="collab">개발 협업</option>
                <option value="sajubiseo">사주비서 관련</option>
                <option value="other">기타</option>
              </select>

              <textarea
                name="message"
                required
                placeholder="메시지 *"
                rows={5}
                className="w-full px-[18px] py-[14px] bg-bg-secondary border border-bg-elevated rounded-[10px] text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:shadow-[0_0_0_3px_rgba(99,102,241,0.15)] focus:outline-none transition-all resize-none"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover disabled:opacity-50 text-white text-[15px] font-medium py-3.5 rounded-[10px] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(99,102,241,0.15)]"
              >
                {loading ? (
                  "보내는 중..."
                ) : (
                  <>
                    보내기 <Send size={15} />
                  </>
                )}
              </button>
            </form>
          </ScrollReveal>
        </div>

        {/* Toast */}
        {submitted && (
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-accent text-white px-6 py-3 rounded-xl flex items-center gap-2 text-sm font-medium shadow-lg z-50 animate-[slideUp_0.3s_ease-out]">
            <Check size={16} />
            보내주셔서 감사합니다! 24시간 내 답변드릴게요.
          </div>
        )}
      </div>
    </section>
  );
}

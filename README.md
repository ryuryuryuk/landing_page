# Kelly Landing Page

Kelly의 개인 브랜딩 랜딩페이지. 개발, 튜터링, AI 서비스, 콘텐츠 활동을 한 페이지에서 보여주는 포트폴리오 사이트입니다.

## Tech Stack

- **Framework:** Next.js 16 (App Router, TypeScript)
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **Icons:** Lucide React + Custom SVG
- **Form:** Formspree
- **Deploy:** Vercel

## Getting Started

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인할 수 있습니다.

## 페이지 구성

| 섹션 | 설명 |
|------|------|
| **Hero** | 이름, 태그라인, 프로필 이미지, CTA 버튼 |
| **About** | 자기소개, 키워드 태그, 수치 카드 (2x2) |
| **Portfolio** | Bento Grid 레이아웃 — 사주비서, 과외, 개발, 유튜브 |
| **Skills** | 기술 스택 칩 (10개) |
| **Contact** | 연락 폼 + 이메일 + SNS 링크 |
| **Footer** | 저작권 + SNS 아이콘 |

## 디자인

- **테마:** Precision Dark (Linear.app 참고)
- **컬러:** 다크 배경 (#09090B) + 인디고 포인트 (#6366F1)
- **폰트:** Outfit (영문 제목) + Noto Sans KR (한글 본문) + JetBrains Mono (라벨)
- **반응형:** 모바일 퍼스트 (768px / 1024px 브레이크포인트)

## 커스터마이징

- **콘텐츠:** 각 섹션 컴포넌트(`src/components/sections/`)에서 텍스트, 링크 수정
- **Formspree:** `Contact.tsx`의 `YOUR_FORM_ID`를 실제 Formspree ID로 교체
- **도메인:** `sitemap.ts`, `robots.ts`의 URL을 실제 도메인으로 변경

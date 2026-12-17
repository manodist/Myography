# 🎨 Myography Design System (DESIGN.md)

> **"모든 위대한 이야기는 아름다운 그릇에 담겨야 합니다."**
> MYography 프로젝트의 디자인 원칙과 스타일 가이드를 정의합니다.

---

## 1. Color Palette (색상 팔레트) 🎨

### Primary Colors (핵심 색상)
| Color Name | Hex Code | Usage | 느낌 |
| :--- | :--- | :--- | :--- |
| **Primary Purple** | `#6b46c1` | 메인 브랜드 컬러, 강조 배경 | 신비로움, 창의성, 깊이감 |
| **Accent Lavender** | `#9f7aea` | 하이라이트, 텍스트 강조, 아이콘 | 우아함, 부드러운 빛, 희망 |
| **Secondary Indigo** | `#4c51bf` | 보조 그라데이션, 깊은 배경 | 신뢰, 지성, 차분함 |

### Background Colors (배경 색상)
| Color Name | Hex Code | Usage |
| :--- | :--- | :--- |
| **Dark Base** | `#0f172a` | 기본 배경색 (Slate-900) |
| **Darker Depth** | `#020617` | 깊은 배경, 페이지 바닥 (Slate-950) |
| **Glass BG** | `rgba(255, 255, 255, 0.03)` | 유리 효과 카드 배경 |

### Gradients (그라데이션)
- **Main Background**: `radial-gradient(circle at top right, #6b46c1, transparent 40%)` + `radial-gradient(circle at bottom left, #4c51bf, transparent 40%)`
- **Text Gradient**: `linear-gradient(135deg, #fff 0%, #9f7aea 100%)`

---

## 2. Typography (타이포그래피) ✍️

### Font Families
1.  **Heading (영문/강조)**: `Montserrat` (Bold 700, ExtraBold 800)
    *   *용도*: 섹션 타이틀, 숫자, 임팩트 있는 키워드
2.  **Body (본문/UI)**: `Pretendard` (Regular 400, SemiBold 600)
    *   *용도*: 일반 텍스트, 설명, 버튼, 입력 필드
3.  **Serif (감성/인용)**: `Nanum Myeongjo` (Regular 400, Bold 700)
    *   *용도*: 명언, 자서전 발췌문, 감성적인 문구

### Font Sizes
- **Page Title**: `2.5rem` ~ `3rem` (Mobile: `2rem`)
- **Section Title**: `2rem` (Gradient Text)
- **Subtitle**: `0.85rem` (Uppercase, Tracking 0.3em)
- **Body Text**: `1.15rem` (Line-height 1.8)

---

## 3. UI Components (핵심 컴포넌트) 🧩

### Future Glass Card (미래지향적 카드)
> `.future-card`
- **특징**: 깊은 블러(`blur(24px)`), 은은한 테두리, 내부 그림자
- **사용처**: 핵심 역량 분석 입력 폼, 데이터 시각화 영역

### Manuscript Card (매뉴스크립트 카드)
> `.manuscript-card`
- **특징**: 종이 질감 느낌의 그라데이션, 세리프 폰트 사용, 클래식한 여백
- **사용처**: Action Plan, 자서전 텍스트, 인용구

### Premium Buttons
- **Primary Button**: `linear-gradient` 배경, 부드러운 `box-shadow` (`--soft-glow`)
- **Ghost Button**: 투명 배경, 호버 시 은은한 라벤더 빛

---

## 4. Animation (애니메이션) 🎬

### Fade In Slide Up (`.animate-in`)
- 요소가 등장할 때 아래에서 위로 부드럽게 올라오며 투명도가 변하는 효과 (0.6s ease-out)

### Staggered Delay (`.stagger-delay-1` ~ `5`)
- 리스트 아이템이 순차적으로 등장하도록 0.1초 단위의 딜레이 적용

---

## 5. Layout Rules (레이아웃 규칙) 📐

- **Max Width**: `1200px` (중앙 정렬)
- **Mobile Padding**: `20px`
- **Card Padding**: `40px` ~ `60px`
- **Spacing**: 섹션 간 `3rem` ~ `5rem` 여백 유지

---

> **Design Philisophy**: "Tech Meets Emotion"
> 차가운 데이터 분석을 따뜻한 감성의 이야기로 풀어내는 것이 Myography 디자인의 핵심입니다.

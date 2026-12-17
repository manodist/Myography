# ✍️ MYography — 나만의 기록으로 완성하는 자서전 & 역량 성장 아카이브

> **"모든 아이의 이야기는 아름다운 그릇에 담겨야 합니다."**
>
> 학생의 일상·에세이·독서 감상·창작 활동을 기록하고, **단어 마인드맵 · 강점/보완 리포트 · 자서전 원고지 · 6대 역량 레이더 차트**로 성장의 궤적을 시각화하는 디지털 자서전 웹 앱입니다.

---

## ✨ 주요 기능

### 1) 4종 글쓰기 기록 (`EntryPage` · `/entry`)
- **`#다이어리`** · **`#에세이`** · **`#감상문`** · **`#작품`** 4가지 테마별 글쓰기 가이드와 자동 높이 조절(Auto-resize) 원고 에디터를 제공합니다.
- 작성하는 글과 함께 나만의 미래 목표(`futureGoal`)를 함께 기록할 수 있습니다.

### 2) 역량 성장 리포트 (`AnalysisPage` · `/analysis`)
- 작성한 글의 핵심 단어를 시각화한 **단어 마인드맵(`WordMindMap`)** 을 생성합니다.
- 글 속에서 드러난 나의 **강점(Pros)과 보완 포인트**를 분석 카드로 정리해 보여줍니다.

### 3) 나만의 자서전 (`StoryPage` · `/story`)
- 작성한 글에서 핵심 문장을 인용 배너로 발췌하고, 클래식한 **원고지 스타일 카드**로 품격 있게 담아냅니다.

### 4) 기록 보관함 (`ArchivePage` · `/archive`)
- 누적 작성한 기록과 히스토리를 한곳에서 조회하고 관리할 수 있습니다.

### 5) 6대 역량 & 진로 탐색 (`AbilityPage` · `/ability`)
- 진로·적성·희망 직무·전공 입력을 바탕으로 **잠재력 · 지속성 · 적응력 · 분석력 · 창의력 · 협업능력** 6대 역량을 **Recharts 레이더 차트**로 시각화합니다.
- 역량 분석 결과에 어울리는 추천 도서·영화·활동 탭 가이드를 제공합니다.

### 6) 2022 개정 교육과정 참고 자료 (`koreacurriculum/`)
- 초·중학교 2022 개정 교육과정 총론 PDF 자료가 저장소 내 `koreacurriculum/`에 함께 수록되어 있습니다.

---

## 📁 프로젝트 구조

```text
Myography/
├── DESIGN.md                         # MYography 다크 글래스 디자인 시스템 가이드
├── INTEGRATION_STRATEGY.md           # 서비스 통합 전략 문서
├── koreacurriculum/                  # 2022 개정 초·중학교 교육과정 총론 참고 PDF
└── src/
    ├── App.tsx                       # 라우팅 (/, /register, /entry, /analysis, /story, /archive, /ability)
    ├── components/
    │   ├── Layout.tsx                # 공통 다크 테마 레이아웃 및 네비게이션
    │   └── WordMindMap.tsx           # 작성 글 키워드 마인드맵 컴포넌트
    └── pages/
        ├── LoginPage.tsx             # 진입 및 로그인
        ├── RegisterPage.tsx          # 사용자 등록
        ├── EntryPage.tsx             # 4종 카테고리 글쓰기 에디터
        ├── AnalysisPage.tsx          # 단어 마인드맵 및 역량 강점 분석 리포트
        ├── StoryPage.tsx             # 자서전 원고지 뷰
        ├── ArchivePage.tsx           # 기록 보관함
        └── AbilityPage.tsx           # 6대 역량 레이더 차트 및 진로 탐색
```

---

## 🛠️ 기술 스택

| 구분 | 사용 기술 |
| :--- | :--- |
| **코어 / 언어** | React 19, TypeScript |
| **빌드 / 라우팅** | Vite 7, React Router v7 (`BrowserRouter`) |
| **데이터 시각화** | Recharts (`RadarChart`) |
| **외부 연동** | Notion SDK (`@notionhq/client`, 환경변수 `NOTION_API_KEY` 연동) |

---

## 🚀 로컬 실행 방법

```bash
# 저장소 복제 및 패키지 설치
git clone https://github.com/manodist/Myography.git
cd Myography
npm install

# 로컬 개발 서버 실행
npm run dev

# 타입 검사 및 프로덕션 빌드
npm run build

# 코드 품질(ESLint) 검사
npm run lint
```

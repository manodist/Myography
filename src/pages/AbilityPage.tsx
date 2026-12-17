import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Radar,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    ResponsiveContainer
} from 'recharts';

interface ActionItem {
    title: string;
    reason: string;
    usage: string;
}

const AbilityPage: React.FC = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);

    // User Inputs
    const [career, setCareer] = useState('');
    const [aptitude, setAptitude] = useState('');
    const [job, setJob] = useState('');
    const [major, setMajor] = useState('');
    const [isAnalyzed, setIsAnalyzed] = useState(false);
    const [activeTab, setActiveTab] = useState<'books' | 'movies' | 'activities'>('books');

    // Default Data
    const defaultData = [
        { subject: '잠재력', A: 100, fullMark: 150 },
        { subject: '지속성', A: 100, fullMark: 150 },
        { subject: '적응력', A: 100, fullMark: 150 },
        { subject: '분석력', A: 100, fullMark: 150 },
        { subject: '창의력', A: 100, fullMark: 150 },
        { subject: '협업능력', A: 100, fullMark: 150 },
    ];

    const [chartData, setChartData] = useState(defaultData);
    const [analysisResult, setAnalysisResult] = useState<{
        title: string;
        description: string;
        recommendation: string;
        otherCareers: { job: string; reason: string }[];
        actionPlan?: {
            books: ActionItem[];
            movies: ActionItem[];
            activities: ActionItem[];
        }
    }>({
        title: "당신의 핵심 역량을 발견해보세요",
        description: "위 키워드를 입력하면 AI가 당신의 잠재된 능력을 분석합니다.",
        recommendation: "",
        otherCareers: []
    });

    // Simulated AI Analysis Logic
    const handleAnalyze = () => {
        if (!career && !aptitude && !job && !major) {
            alert("최소 한 가지 이상의 키워드를 입력해주세요!");
            return;
        }

        setIsLoading(true);

        // Simulate API delay
        setTimeout(() => {
            setIsLoading(false);
            setIsAnalyzed(true);
            generateAbilityData();
        }, 2000);
    };

    const generateAbilityData = () => {
        let newTitle = "다재다능한 융합형 인재";
        let newDesc = "다양한 분야를 아우르는 균형 잡힌 능력을 보유하고 있습니다.";
        let newRec = "적합 직무: 전략 기획자, 비즈니스 분석가, 제너럴리스트";
        let newOther = [
            { job: "창업가", reason: "다양한 분야를 연결하고 시스템을 구축하는 통합적 리더십에 최적화되어 있습니다." },
            { job: "컨설턴트", reason: "객관적인 데이터와 직관을 조화시켜 문제의 본질을 꿰뚫는 분석력이 뛰어납니다." },
            { job: "교육 기획자", reason: "복잡한 지식을 구조화하여 타인에게 전달하는 전달력과 커리큘럼 설계 능력이 돋보입니다." }
        ];
        let newActionPlan = {
            books: [
                { title: "폴리매스 (Waqas Ahmed)", reason: "다양한 분야를 연결하는 통합적 사고법을 제시합니다.", usage: "매일 30분씩 다른 분야의 도서를 교차해서 읽으며 공통점을 찾아보세요." },
                { title: "생각의 탄생 (Robert Root-Bernstein)", reason: "창조적 사고를 위한 13가지 도구를 실무에 적용하게 돕습니다.", usage: "책에서 제시한 '추상화' 단계를 업무 프로세스 시각화에 적용해 보세요." }
            ],
            movies: [
                { title: "인터스텔라 (2014)", reason: "과학적 논리와 인간적 감성이 융합된 최고의 사례입니다.", usage: "복잡한 문제 해결 시 기술적 가능성과 인간적 가치를 동시에 고려하는 관점을 체득하세요." },
                { title: "이미테이션 게임 (2014)", reason: "불가능을 가능케 하는 끈기와 알고리즘적 사고의 정수입니다.", usage: "데이터 분석 시 겉으로 드러나지 않는 패턴을 찾는 집요함을 벤치마킹하세요." }
            ],
            activities: [
                { title: "다양한 분야의 뉴스레터 구독", reason: "트렌드의 교차점을 발견하는 가장 효율적인 방법입니다.", usage: "경제, IT, 예술 분야 뉴스레터를 하나씩 선정해 매일 아침 스크랩하세요." },
                { title: "아이디어 공모전 참여", reason: "이론적인 역량을 실전 결과물로 전환하는 훈련입니다.", usage: "자신의 주 전공이 아닌 분야의 팀원과 협업하여 시너지를 경험해 보세요." }
            ]
        };

        let abilities = [...defaultData];
        const combinedInput = `${career} ${aptitude} ${job} ${major} `;

        if (combinedInput.includes("디자이너") || combinedInput.includes("예술") || combinedInput.includes("미술")) {
            newTitle = "창의적 비주얼 아티스트";
            newDesc = "독창적인 시각과 감각적인 표현력이 돋보입니다.";
            newRec = "적합 직무: UI/UX 디자이너, 브랜드 디자이너, 일러스트레이터";
            newOther = [
                { job: "성형외과 전문의", reason: "황금 비율을 찾는 안목과 섬세한 시각적 감각이 요구되는 고도의 전문직입니다." },
                { job: "푸드 스타일리스트", reason: "색감의 조화와 미학적 배치를 통해 소비자에게 시각적 즐거움을 주는 영역입니다." },
                { job: "범죄 심리 분석가", reason: "디테일한 관찰력(Observer)을 바탕으로 숨겨진 패턴과 심리의 흔적을 포착하는 데 탁월합니다." }
            ];
            newActionPlan = {
                books: [
                    { title: "디자인의 디자인 (하라 켄야)", reason: "디자인의 본질인 '비우기'와 '본질 찾기'의 철학을 정립해줍니다.", usage: "작업 시 불필요한 요소를 걷어내는 '화이트스페이스' 최적화 훈련에 참고하세요." },
                    { title: "좋아 보이는 것들의 비밀 (이랑주)", reason: "시각적 요소가 인간의 심리에 미치는 영향력을 데이터로 보여줍니다.", usage: "상세 페이지 레이아웃 설계 시 시선의 흐름(F-Pattern)을 적용하는 가이드로 쓰세요." }
                ],
                movies: [
                    { title: "미드나잇 인 파리 (2011)", reason: "예술적 영감이 시대를 초월해 어떻게 순환하는지 시각적으로 보여줍니다.", usage: "과거의 레트로 디자인을 현대적으로 재해석하는 '뉴트로' 감각을 키워보세요." },
                    { title: "코코 샤넬 (2009)", reason: "기존의 틀을 깨는 혁신적인 스타일링과 브랜딩의 정석입니다.", usage: "사용자 중심의 실용성과 우아함을 동시에 갖춘 인터페이스 설계 철학을 연습하세요." }
                ],
                activities: [
                    { title: "Daily Reference 수집", reason: "디자이너의 눈을 날카롭게 유지하는 가장 기초적이면서 강력한 습관입니다.", usage: "Behance에서 가장 영감을 주는 작업 3개를 골라 매일 캡션과 함께 기록하세요." },
                    { title: "나만의 브랜드 로고 디자인", reason: "핵심 가치를 하나의 시각적 상징으로 압축하는 고도의 훈련입니다.", usage: "자신의 이름을 브랜드화하여 명함과 포트폴리오 메인 테마를 직접 완성해 보세요." }
                ]
            };
            abilities = [
                { subject: '창의력', A: 140, fullMark: 150 },
                { subject: '색채감각', A: 130, fullMark: 150 },
                { subject: '도구활용', A: 120, fullMark: 150 },
                { subject: '트렌드', A: 110, fullMark: 150 },
                { subject: '소통능력', A: 90, fullMark: 150 },
                { subject: '관찰력', A: 125, fullMark: 150 },
            ];
        } else if (combinedInput.includes("개발") || combinedInput.includes("컴퓨터") || combinedInput.includes("엔지니어")) {
            newTitle = "논리적 문제해결사";
            newDesc = "복잡한 구조를 파악하고 최적의 솔루션을 찾아냅니다.";
            newRec = "적합 직무: 백엔드 개발자, 데이터 엔지니어, 시스템 아키텍트";
            newOther = [
                { job: "추리 소설 작가", reason: "치밀한 인과관계 설정과 논리적 서사 구조(Architecture)를 구축하는 지적 설계자입니다." },
                { job: "작곡가", reason: "수학적 질서와 화성학적 논리를 바탕으로 완벽한 코드(Chord/Code)를 조립하는 창조자입니다." },
                { job: "법조인", reason: "정교한 논리적 모순을 찾아내고 체계적인 법령 해석을 수행하는 시스템적 사고의 정수입니다." }
            ];
            newActionPlan = {
                books: [
                    { title: "클린 코드 (Robert C. Martin)", reason: "단순히 돌아가는 코드가 아닌, 유지보수 가능한 '예술'로서의 코드를 지향하게 합니다.", usage: "작성한 코드 중 1주일이 지난 시점에서 이해되지 않는 부분을 리팩토링해 보세요." },
                    { title: "함께 자라기 (김창준)", reason: "기술적 성장을 넘어 소프트 스킬과 협업의 중요성을 일깨워줍니다.", usage: "동료의 코드를 리뷰하며 피드백을 주고받는 '심리적 안전감' 형성 연습을 해보세요." }
                ],
                movies: [
                    { title: "소셜 네트워크 (2010)", reason: "아이디어가 기술을 만나 세상을 바꾸는 폭발적인 에너지를 묘사합니다.", usage: "빠른 MVP(Minimum Viable Product) 제작 후 시장 반응을 살피는 애자일 정신을 체득하세요." },
                    { title: "매트릭스 (1999)", reason: "세계를 시스템적 구조로 바라보는 아키텍처적 사고의 극치입니다.", usage: "애플리케이션의 전체 데이터 흐름도(Data Flow Diagram)를 머릿속으로 그려보는 훈련을 하세요." }
                ],
                activities: [
                    { title: "Github 1일 1커밋", reason: "성장은 선형적인 것이 아니라 꾸준한 습관의 누적임을 증명합니다.", usage: "새로운 기술 문서를 번역하거나 작은 버그를 하나씩 고쳐나가는 일상을 유지하세요." },
                    { title: "알고리즘 문제 풀이", reason: "컴퓨팅 사고력을 극대화하여 효율적인 코드 작성의 기초를 다집니다.", usage: "풀이에 성공한 문제도 다른 사람의 코드를 보며 시간 복잡도를 더 줄일 방법을 찾으세요." }
                ]
            };
            abilities = [
                { subject: '논리력', A: 145, fullMark: 150 },
                { subject: '구현력', A: 135, fullMark: 150 },
                { subject: '디버깅', A: 120, fullMark: 150 },
                { subject: '구조화', A: 130, fullMark: 150 },
                { subject: '집요함', A: 140, fullMark: 150 },
                { subject: '학습력', A: 125, fullMark: 150 },
            ];
        } else if (combinedInput.includes("마케팅") || combinedInput.includes("기획") || combinedInput.includes("경영")) {
            newTitle = "시장 흐름을 읽는 전략가";
            newDesc = "데이터와 트렌드를 분석하여 가치를 창출합니다.";
            newRec = "적합 직무: 퍼포먼스 마케터, 서비스 기획자, PM";
            newOther = [
                { job: "선거 전략가", reason: "대중의 심리를 읽고 승리를 위한 결정적인 담론(Agenda)을 형성하는 최고의 마케터입니다." },
                { job: "영화 제작자", reason: "자본과 크리에이티브를 조율하여 하나의 거대한 프로젝트를 시장에 성공시키는 총괄 기획자입니다." },
                { job: "투자 심사역", reason: "비즈니스 모델의 수익성과 미래 가치를 객관적인 데이터로 검증하는 날카로운 안목을 보유했습니다." }
            ];
            newActionPlan = {
                books: [
                    { title: "마케팅 불변의 법칙 (Al Ries)", reason: "시장의 판도를 결정짓는 본질적인 원리들을 꿰뚫게 도와줍니다.", usage: "업계 경쟁사들의 포지셔닝 전략을 이 책의 법칙들에 대입해 분석 보고서를 써보세요." },
                    { title: "기획의 정석 (박신영)", reason: "상대방의 'Why'를 공략하는 설득력 있는 기획의 기술을 전수합니다.", usage: "자신의 프로젝트를 'Why-What-How' 구조에 맞춰 1장짜리 기획서로 압축해 보세요." }
                ],
                movies: [
                    { title: "머니볼 (2011)", reason: "전통적인 편견을 깨고 데이터만으로 승리를 쟁취하는 과정을 보여줍니다.", usage: "직관에 의존하는 결정 대신 데이터 근거가 확실한 의사결정 프로세스를 설계하는 연습을 하세요." },
                    { title: "파운더 (2016)", reason: "비즈니스 모델의 확장성과 시스템 구축의 중요성을 현실적으로 묘사합니다.", usage: "단순한 제품 판매를 넘어 지속 가능한 '플랫폼' 비즈니스 구조를 연구해 보세요." }
                ],
                activities: [
                    { title: "Trend Report 스캔/요약", reason: "시장의 변화를 가장 빠르게 포착하여 기회 요인을 찾는 훈련입니다.", usage: "연도별 트렌드 보고서에서 자신의 프로젝트에 적용할 키워드 3개를 도출해 보세요." },
                    { title: "SNS 계정 마케팅 테스트", reason: "이론이 아닌 실제 숫자로 마케팅 효율을 검증하는 살아있는 실습입니다.", usage: "매주 다른 콘텐츠 컨셉으로 A/B 테스트를 진행하고 데이터(CTR, 도달률)를 기록하세요." }
                ]
            };
            abilities = [
                { subject: '분석력', A: 135, fullMark: 150 },
                { subject: '설득력', A: 140, fullMark: 150 },
                { subject: '기획력', A: 130, fullMark: 150 },
                { subject: '트렌드', A: 145, fullMark: 150 },
                { subject: '네트워킹', A: 120, fullMark: 150 },
                { subject: '추진력', A: 125, fullMark: 150 },
            ];
        }

        setChartData(abilities);
        setAnalysisResult({
            title: newTitle,
            description: newDesc,
            recommendation: newRec,
            otherCareers: newOther,
            actionPlan: newActionPlan
        });
    };

    return (
        <div className="animate-in premium-layout-container future-page-wrapper">
            <header className="section-header text-center future-main-header">
                <h2 className="future-title-premium future-main-title">✨가능성 시뮬레이션</h2>
                <p className="future-text-modern future-main-desc text-center">미래를 위한 역량을 분석하고 진로를 설계합니다.</p>
            </header>

            {/* Input Section */}
            <div className="future-card animate-in">
                <div className="future-header-bordered">
                    <span className="future-subtitle-premium">Capability Input</span>
                    <h3 className="future-title-premium future-station-title">
                        데이터 입력 스테이션
                    </h3>
                </div>

                <div className="grid-2-cols future-input-group">
                    <div>
                        <label className="input-label-premium">희망 직업</label>
                        <input
                            type="text"
                            className="input-field-premium"
                            placeholder="예: UX 디자이너"
                            value={job}
                            onChange={(e) => setJob(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="input-label-premium">관심 전공</label>
                        <input
                            type="text"
                            className="input-field-premium"
                            placeholder="예: 시각디자인"
                            value={major}
                            onChange={(e) => setMajor(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="input-label-premium">나의 적성</label>
                        <input
                            type="text"
                            className="input-field-premium"
                            placeholder="예: 활동적인 운동, 섬세한 조립"
                            value={aptitude}
                            onChange={(e) => setAptitude(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="input-label-premium">목표/비전</label>
                        <input
                            type="text"
                            className="input-field-premium"
                            placeholder="예: 미래를 여는 사람"
                            value={career}
                            onChange={(e) => setCareer(e.target.value)}
                        />
                    </div>
                </div>

                <button
                    className="primary-btn full-width-btn future-analyze-btn"
                    onClick={handleAnalyze}
                    disabled={isLoading}
                >
                    {isLoading ? '🤖 AI 알고리즘 연산 중...' : '🔍 역량 분석 엔진 가동'}
                </button>
            </div>

            {/* Hexagon Chart Section */}
            {(isAnalyzed || isLoading) && (
                <div className="future-card animate-in">
                    {isLoading ? (
                        <div className="chart-loading-overlay future-loader-container">
                            <div className="radar-spinner"></div>
                            <p className="future-text-modern future-loader-text">데이터 클러스터 구성 중...</p>
                        </div>
                    ) : (
                        <div className="future-chart-box">
                            <div className="future-chart-wrapper">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                                        <PolarGrid stroke="rgba(159, 122, 234, 0.3)" />
                                        <PolarAngleAxis
                                            dataKey="subject"
                                            tick={{ fill: '#fff', fontSize: 13, fontWeight: '700', fontFamily: 'var(--font-heading)' }}
                                        />
                                        <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                                        <Radar
                                            name="Ability Score"
                                            dataKey="A"
                                            stroke="var(--accent-lavender)"
                                            strokeWidth={4}
                                            fill="var(--accent-lavender)"
                                            fillOpacity={0.5}
                                        />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="future-chart-result-header">
                                <span className="future-subtitle-premium">Simulation Analysis</span>
                                <h3 className="future-title-premium future-chart-result-title">
                                    {analysisResult.title}
                                </h3>
                                <p className="future-text-modern text-center">
                                    {analysisResult.description}
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Analysis Result Section */}
            {isAnalyzed && !isLoading && (
                <div className="future-card animate-in">
                    <div className="future-header-bordered">
                        <span className="future-subtitle-premium">Personalized Insight</span>
                        <h3 className="future-title-premium future-result-subtitle">
                            AI 맞춤형 진로 리포트
                        </h3>
                    </div>

                    <div className="future-analysis-clean">
                        <h4 className="future-subtitle-premium future-analysis-header">
                            핵심 역량 분석 결과
                        </h4>
                        <p className="future-text-modern future-spectrum-desc">
                            알고리즘 분석 결과, <strong>{chartData[0].subject}</strong>과 <strong>{chartData[1].subject}</strong> 영역에서 뛰어난 능력을 보입니다. <br></br>
                            이는 고도화된 직무 수행 시 핵심적인 경쟁 우위가 될 것입니다.
                        </p>
                        <div className="future-recommend-box">
                            <p className="future-recommend-text">
                                ✅ 최적화 직무: {analysisResult.recommendation.split(': ')[1]}
                            </p>
                        </div>
                    </div>

                    <div className="future-spectrum-section">
                        <span className="future-subtitle-premium future-spectrum-subtitle">
                            스펙트럼 확장 제안 (Potential)
                        </span>
                        <p className="future-text-modern future-spectrum-desc">
                            현재의 목표를 넘어 잠재력이 가장 빛날 수 있는 또 다른 가능성의 영역들입니다.
                        </p>
                        <div className="future-potential-list">
                            {analysisResult.otherCareers.map((item, idx) => (
                                <div
                                    key={idx}
                                    className={`future-potential-item animate-in ${idx < 5 ? `stagger-delay-${idx + 1}` : ''}`}
                                >
                                    <div className="future-potential-job-box">
                                        <span className="future-potential-dot"></span>
                                        <span className="future-potential-job">{item.job}</span>
                                    </div>
                                    <p className="future-potential-reason">
                                        {item.reason}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Action Plan Section */}
                    {analysisResult.actionPlan && (
                        <div className="future-milestone-section">
                            <h4 className="future-title-premium future-milestone-title">
                                성장 가이드 Action Plan
                            </h4>
                            <div className="future-tab-container">
                                {[
                                    { id: 'books', label: '📚 독서', emoji: '📚' },
                                    { id: 'movies', label: '🎬 영상', emoji: '🎬' },
                                    { id: 'activities', label: '🏃 활동', emoji: '🏃' }
                                ].map((tab) => (
                                    <button
                                        key={tab.id}
                                        className={`future-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                                        onClick={() => setActiveTab(tab.id as 'books' | 'movies' | 'activities')}
                                    >
                                        <span className="future-tab-emoji">{tab.emoji}</span>
                                        <span className="future-tab-label">{tab.label.replace(tab.emoji, '').trim()}</span>
                                    </button>
                                ))}
                            </div>

                            <div className="action-plan-grid future-action-grid-wrapper">
                                {activeTab === 'books' && (
                                    <div className="future-action-card animate-in">
                                        <ul className="future-action-list">
                                            {analysisResult.actionPlan.books.map((item, idx) => (
                                                <li key={idx} className="future-action-list-item">
                                                    <span className="future-action-item-title">{item.title}</span>
                                                    <span className="future-action-reason">💡 {item.reason}</span>
                                                    <span className="future-action-usage">🏃 {item.usage}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                                {activeTab === 'movies' && (
                                    <div className="future-action-card animate-in">
                                        <ul className="future-action-list">
                                            {analysisResult.actionPlan.movies.map((item, idx) => (
                                                <li key={idx} className="future-action-list-item">
                                                    <span className="future-action-item-title">{item.title}</span>
                                                    <span className="future-action-reason">💡 {item.reason}</span>
                                                    <span className="future-action-usage">🏃 {item.usage}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                                {activeTab === 'activities' && (
                                    <div className="future-action-card animate-in">
                                        <ul className="future-action-list">
                                            {analysisResult.actionPlan.activities.map((item, idx) => (
                                                <li key={idx} className="future-action-list-item">
                                                    <span className="future-action-item-title">{item.title}</span>
                                                    <span className="future-action-reason">💡 {item.reason}</span>
                                                    <span className="future-action-usage">🏃 {item.usage}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            )}

            <div className="future-page-footer">
                <button
                    className="secondary-btn full-width-btn future-footer-btn"
                    onClick={() => navigate('/archive')}
                >
                    데이터 아카이브로 복귀 📂
                </button>
            </div>
        </div>
    );
};

export default AbilityPage;

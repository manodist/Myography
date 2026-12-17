import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

interface ArchiveEntry {
    id: string;
    date: string;
    title: string;
    category: 'diary' | 'essay' | 'review' | 'work';
    content: string;
}

const ArchivePage: React.FC = () => {
    const navigate = useNavigate();
    const [activeFolder, setActiveFolder] = useState<'diary' | 'essay' | 'review' | 'work' | null>(null);
    const [activeEntry, setActiveEntry] = useState<ArchiveEntry | null>(null);

    // Helper to format date with zero-padding
    const formatDate = (year: number, month: number, day: number) => {
        const mm = month.toString().padStart(2, '0');
        const dd = day.toString().padStart(2, '0');
        return `${year}.${mm}.${dd}`;
    };

    // Rich Dummy Data Generation
    const mockArchives: ArchiveEntry[] = useMemo(() => {
        const data: ArchiveEntry[] = [];

        // Diary Entries
        data.push(
            { id: 'd1', category: 'diary', date: formatDate(2026, 2, 19), title: '오늘의 작은 승리', content: '코딩이 생각보다 잘 풀렸다. 역시 꾸준함이 답이다. 처음에는 막막했던 기능들이 하나둘씩 완성되어가는 모습을 보니 보람을 느낀다. 작은 성취들이 모여 큰 자신감이 된다는 말을 실감하는 하루였다.' },
            { id: 'd2', category: 'diary', date: formatDate(2026, 2, 18), title: '비 오는 날의 카페', content: '창밖 빗소리를 들으며 커피 한 잔. 이런 여유가 좋다. 빗방울이 유리창에 맺혀 흐르는 모습을 한참이나 바라보았다. 바쁜 일상 속에서 이런 쉼표 같은 순간은 정말 소중하다.' },
            { id: 'd3', category: 'diary', date: formatDate(2026, 2, 15), title: '친구와의 저녁 약속', content: '오랜만에 만난 친구들과 맛있는 저녁. 옛날 이야기는 언제나 즐겁다. 각자의 위치에서 치열하게 살아가고 있는 모습을 보니 자극도 받고 위로도 된다. 다음 모임이 벌써 기다려진다.' },
            { id: 'd4', category: 'diary', date: formatDate(2026, 2, 10), title: '새로운 취미 시작', content: '필름 카메라를 샀다. 디지털과는 다른 아날로그만의 매력이 있다. 셔터를 누를 때의 그 묵직한 손맛과, 현상될 때까지 기다리는 설렘. 첫 롤을 어떻게 채울지 고민하는 시간조차 행복하다.' },
            { id: 'd5', category: 'diary', date: formatDate(2026, 2, 8), title: '산책하기 좋은 날씨', content: '공원을 걸으며 생각 정리. 바람이 시원했다. 복잡했던 머릿속이 조금은 맑아지는 기분이다. 걷는다는 건 단순히 운동이 아니라, 마음을 돌보는 행위이기도 한 것 같다.' }
        );

        // Essay Entries
        data.push(
            { id: 'e1', category: 'essay', date: formatDate(2026, 2, 17), title: 'AI와 인간의 공존에 대하여', content: '기술이 발전할수록 우리의 본연의 가치는 무엇인지 고민해보는 시간이었다. AI가 할 수 없는 영역, 즉 공감과 창의성, 그리고 인간적인 따뜻함이야말로 우리가 지켜야 할 고유한 가치가 아닐까? 도구를 도구답게 쓰면서도 인간다움을 잃지 않는 지혜가 필요하다.' },
            { id: 'e2', category: 'essay', date: formatDate(2026, 2, 12), title: '실패가 주는 교훈', content: '넘어지는 것은 부끄러운 일이 아니다. 다시 일어나는 법을 배우는 과정일 뿐. 모든 성공한 사람들의 뒤에는 무수한 실패의 기록이 있다. 중요한 것은 실패하지 않는 것이 아니라, 실패로부터 무엇을 배우고 어떻게 성장하느냐이다.' },
            { id: 'e3', category: 'essay', date: formatDate(2026, 2, 5), title: '기록의 힘', content: '기억은 흐릿해지지만 기록은 남는다. 나를 위해 쓰는 글의 중요성을 다시금 깨닫는다. 스쳐 지나가는 감정과 생각들을 붙잡아두지 않으면 영영 사라져 버린다. 훗날 나의 역사가 될 오늘의 기록들을 소중히 여기자.' }
        );

        // Review Entries
        data.push(
            { id: 'r1', category: 'review', date: formatDate(2026, 2, 19), title: '파친코를 읽고 느낀 보이지 않는 끈', content: '역사라는 거대한 파도 속에서 개인이 버텨내는 힘에 대해 깊이 생각해보게 되었다. 세대와 세대를 잇는 그 끈끈함, 그리고 고난 속에서도 잃지 않는 존엄성에 대하여. 한 가족의 대서사를 통해 우리의 지난 역사를 되돌아보게 만드는 강렬한 작품이다.' },
            { id: 'r2', category: 'review', date: formatDate(2026, 2, 14), title: '영화 [인셉션] 다시보기', content: '꿈속의 꿈. 무의식을 탐구하는 놀라운 상상력. 결말의 팽이는 쓰러졌을까? 크리스토퍼 놀란 감독의 치밀한 설계에 다시 한번 감탄했다. 볼 때마다 새로운 해석이 가능한 명작.' },
            { id: 'r3', category: 'review', date: formatDate(2026, 2, 1), title: '전시회: 빛의 벙커', content: '몰입형 미디어 아트의 정수. 고흐의 별이 빛나는 밤에 내 마음도 빛났다. 음악과 영상이 어우러져 마치 그림 속에 들어온 듯한 환상적인 경험이었다. 예술이 주는 위로가 무엇인지 느낄 수 있었던 시간.' }
        );

        // Work Entries
        data.push(
            { id: 'w1', category: 'work', date: formatDate(2026, 2, 18), title: '완벽한 오후의 코딩 기록', content: 'Myography의 핵심 레이아웃을 다듬으며 디자인과 코드의 정렬을 맞췄다. 소설까지 추가하니 더욱 풍성해진 느낌! 사용자 경험을 최우선으로 고려하며 디테일 하나하나에 신경 썼다. 결과물이 마음에 든다.' },
            { id: 'w2', category: 'work', date: formatDate(2026, 2, 16), title: 'UI 디자인 시스템 구축', content: '일관된 사용자 경험을 위해 컬러 팔레트와 타이포그래피를 정리했다. 컴포넌트 라이브러리를 통해 개발 생산성을 높이고, 브랜드 아이덴티티를 강화하는 기반을 마련했다.' },
            { id: 'w3', category: 'work', date: formatDate(2026, 2, 9), title: 'React 성능 최적화', content: '불필요한 렌더링을 줄여 앱 속도가 2배 빨라졌다. 뿌듯하다. useMemo와 useCallback을 적절히 활용하고, 가상 스크롤을 도입하여 대용량 데이터 처리 성능을 개선했다.' },
            { id: 'w4', category: 'work', date: formatDate(2026, 2, 4), title: '새로운 프로젝트 기획안', content: '사용자의 니즈를 분석하고 혁신적인 솔루션을 제안하는 기획서 초안 작성. 시장 조사를 바탕으로 타겟 오디언스를 명확히 하고, 경쟁사 분석을 통해 차별화 전략을 수립했다.' }
        );

        return data.sort((a, b) => b.date.localeCompare(a.date));
    }, []);

    const categoryIcons = {
        diary: '📔',
        essay: '✍️',
        review: '📽️',
        work: '🎨'
    };

    const categoryNames = {
        diary: '다이어리',
        essay: '에세이',
        review: '감상문',
        work: '창작활동'
    };

    // Aggregate data by category
    const folderData = useMemo(() => {
        const folders = {
            diary: { count: 0, latestDate: '' },
            essay: { count: 0, latestDate: '' },
            review: { count: 0, latestDate: '' },
            work: { count: 0, latestDate: '' }
        };

        mockArchives.forEach(entry => {
            const cat = folders[entry.category];
            cat.count += 1;
            if (!cat.latestDate || entry.date > cat.latestDate) {
                cat.latestDate = entry.date;
            }
        });

        return folders;
    }, [mockArchives]);

    const categories: Array<'diary' | 'essay' | 'review' | 'work'> = ['diary', 'essay', 'review', 'work'];

    const displayedArchives = activeFolder
        ? mockArchives.filter(a => a.category === activeFolder)
        : [];

    const handleBack = () => {
        if (activeEntry) {
            setActiveEntry(null);
            return;
        }
        if (activeFolder) {
            setActiveFolder(null);
            return;
        }
        navigate('/entry');
    };

    return (
        <div className="animate-in form-container archive-page-container">
            <header className="section-header archive-header">
                <button
                    onClick={handleBack}
                    className="icon-button back-circle-btn"
                    title="Back"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M15 19L8 12L15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
                <div className="header-title-group">
                    <h2 className="section-title">
                        {activeFolder ? `${categoryIcons[activeFolder]} ${categoryNames[activeFolder]} 보관함` : '나의 자서전 보관함 📚'}
                    </h2>
                    <p className="subtitle no-margin">
                        {activeEntry
                            ? '기록을 자세히 읽어봅니다'
                            : activeFolder
                                ? `${folderData[activeFolder].count}개의 이야기가 담겨있습니다`
                                : '기록이 당신의 미래를 만듭니다'
                        }
                    </p>
                </div>
                <div className="spacer"></div>
            </header>

            {/* Content Area */}
            <div className="content-area-scrollable">
                {!activeFolder && !activeEntry && (
                    <div className="folder-grid-layout">
                        {categories.map(cat => (
                            <div key={cat} className="glass-card folder-card-optimized"
                                onClick={() => setActiveFolder(cat)}
                            >
                                <span className="folder-icon">{categoryIcons[cat]}</span>
                                <h3 className="folder-title">{categoryNames[cat]}</h3>

                                <div className="folder-stats-group">
                                    <span className="goal-badge small-font">
                                        {folderData[cat].count}개의 기록
                                    </span>
                                    <span className="archive-card-date mt-5">
                                        최근: {folderData[cat].latestDate ? folderData[cat].latestDate : '-'}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* 2. List View (Icons Removed as requested) */}
                {activeFolder && !activeEntry && (
                    <div className="archive-list-layout animate-in">
                        {displayedArchives.map(entry => (
                            <div key={entry.id}
                                className="glass-card archive-card-optimized"
                                onClick={() => setActiveEntry(entry)}
                            >
                                <div className="archive-card-header">
                                    <h4 className="archive-card-title">
                                        {entry.title}
                                    </h4>
                                    <span className="archive-card-date">
                                        {entry.date}
                                    </span>
                                </div>
                                <p className="archive-card-excerpt">
                                    {entry.content}
                                </p>
                            </div>
                        ))}
                    </div>
                )}

                {/* 3. Detail View (Full Content) - Updated to New Premium Style */}
                {activeEntry && (
                    <div className="archive-detail-container animate-in premium-layout-container">
                        <div className="manuscript-card">
                            <div className="corner-line line-tl"></div>
                            <div className="corner-line line-tr"></div>
                            <div className="corner-line line-bl"></div>
                            <div className="corner-line line-br"></div>

                            <div className="manuscript-header-premium">
                                <span className="manuscript-subtitle-premium">MYOGRAPHY ARCHIVE</span>
                                <h2 className="manuscript-title-premium">
                                    {activeEntry.title}
                                </h2>
                                <div className="manuscript-meta-premium">
                                    <span>Recorded on {activeEntry.date}</span>
                                    <span>•</span>
                                    <span>{categoryNames[activeEntry.category]}</span>
                                </div>
                            </div>

                            <div className="manuscript-content-premium">
                                <span className="drop-cap-premium">
                                    {activeEntry.content.charAt(0)}
                                </span>
                                {activeEntry.content.slice(1)}
                            </div>

                            <div className="manuscript-footer-premium">
                                <div className="auth-stamp-premium">
                                    Official Record
                                </div>
                            </div>
                        </div>

                        <button
                            className="primary-btn full-width-btn mt-20 p-15 flex-center gap-10 text-1rem"
                            onClick={() => navigate('/analysis', {
                                state: {
                                    title: activeEntry.title,
                                    content: activeEntry.content,
                                    category: activeEntry.category
                                }
                            })}
                        >
                            <span>⚡</span> 이 기록 분석하기
                        </button>
                    </div>
                )}
            </div>

            {!activeEntry && (
                <div className="action-bar-vertical">
                    <button
                        className="secondary-btn full-width-btn"
                        onClick={() => navigate('/entry')}
                    >
                        새로운 기록 남기러 가기
                    </button>
                    <button
                        className="ability-nav-btn"
                        onClick={() => navigate('/ability')}
                        title="View my core abilities"
                    >
                        🕸️ 나의 핵심 역량 확인하기
                    </button>
                </div>
            )}
        </div>
    );
};

export default ArchivePage;

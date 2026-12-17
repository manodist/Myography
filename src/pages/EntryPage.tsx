import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const EntryPage: React.FC = () => {
    const navigate = useNavigate();
    const [selectedCategory, setSelectedCategory] = useState<'diary' | 'essay' | 'review' | 'work'>('diary');
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [futureGoal, setFutureGoal] = useState('');
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
    const [showLines, setShowLines] = useState(true);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
        }
    }, [content]);

    const placeholders = {
        diary: {
            title: "오늘의 제목을 지어줘. (예: 완벽한 오후)",
            content: "오늘 하루, 너에게는 어떤 특별한 의미였니? 소중한 일상을 기록해봐. ✨"
        },
        essay: {
            title: "에세이의 주제는 뭐야? (예: AI와 인류의 미래)",
            content: "하나의 주제에 대해 깊게 고민해본 네 생각의 지도를 완성해봐. ✍️"
        },
        review: {
            title: "어떤 감상을 남길까? (예: 어린왕자를 읽고)",
            content: "책, 영화, 전시... 너의 마음을 움직인 깊은 여운을 남겨볼까? 📽️"
        },
        work: {
            title: "너의 작품 이름은? (예: 마이오그래피 개발)",
            content: "코딩, 디자인, 프로젝트, 소설... 열정을 쏟은 모든 창작 활동이 너의 작품이야! 🎨"
        }
    };



    const categoryLabels = {
        diary: "#다이어리",
        essay: "#에세이",
        review: "#감상문",
        work: "#창작활동"
    };

    const buttonTitles = {
        diary: "다이어리",
        essay: "에세이",
        review: "감상문",
        work: "창작활동"
    };

    const handleSave = () => {
        if (!content || !title) return;
        setSaveStatus('saving');
        // Simulate save
        setTimeout(() => {
            setSaveStatus('saved');
            setTimeout(() => setSaveStatus('idle'), 2000);
        }, 800);
    };

    const handleSelectCategory = (cat: 'diary' | 'essay' | 'review' | 'work') => {
        setSelectedCategory(cat);
    };

    // Font State
    const [fontStyle, setFontStyle] = useState<'sans' | 'serif' | 'handwriting'>('sans');

    const handleToggleFont = () => {
        if (fontStyle === 'sans') setFontStyle('serif');
        else if (fontStyle === 'serif') setFontStyle('handwriting');
        else setFontStyle('sans');
    };

    return (
        <div className="animate-in form-container">
            {/* Self-Prophecy Banner - Interactive Goal */}
            <div className="prophecy-banner glass-card">
                <div className="animate-in goal-input-wrapper">
                    <span className="goal-input-label">🔮 꿈꾸는 미래</span>
                    <input
                        className="goal-input"
                        value={futureGoal}
                        onChange={(e) => setFutureGoal(e.target.value)}
                        placeholder="바라는 미래의 모습을 적어줘!"
                        onKeyDown={(e) => e.key === 'Enter' && (e.target as HTMLInputElement).blur()}
                    />

                    <div className="nutrient-bar-fill"></div>
                </div>

                {/* Folder Archiving */}
                <div className="folder-grid">
                    <div
                        className={`glass-card folder-item ${selectedCategory === 'diary' ? 'active' : ''}`}
                        onClick={() => handleSelectCategory('diary')}
                    ><span>📔</span><span>{buttonTitles.diary}</span></div>
                    <div
                        className={`glass-card folder-item ${selectedCategory === 'essay' ? 'active' : ''}`}
                        onClick={() => handleSelectCategory('essay')}
                    ><span>✍️</span><span>{buttonTitles.essay}</span></div>
                    <div
                        className={`glass-card folder-item ${selectedCategory === 'review' ? 'active' : ''}`}
                        onClick={() => handleSelectCategory('review')}
                    ><span>📽️</span><span>{buttonTitles.review}</span></div>
                    <div
                        className={`glass-card folder-item ${selectedCategory === 'work' ? 'active' : ''}`}
                        onClick={() => handleSelectCategory('work')}
                    ><span>🎨</span><span>{buttonTitles.work}</span></div>
                </div>

                <div className="glass-card login-card entry-main-card">
                    <div className="entry-header">
                        <div className="entry-header-center">
                            <span className="goal-badge">{categoryLabels[selectedCategory]}</span>
                            <span className="entry-char-count">({content.length}자)</span>
                        </div>
                        <div className="entry-header-controls">
                            <button
                                className={`line-toggle-btn ${fontStyle !== 'sans' ? 'active' : ''}`}
                                onClick={handleToggleFont}
                                title="폰트 변경 (고딕 -> 명조 -> 손글씨)"
                            >
                                {fontStyle === 'sans' ? '🔤 고딕' : fontStyle === 'serif' ? '✒️ 명조' : '✍️ 손글씨'}
                            </button>
                            <button
                                className={`line-toggle-btn ${showLines ? 'active' : ''}`}
                                onClick={() => setShowLines(!showLines)}
                                title={showLines ? "줄 끄기" : "줄 켜기"}
                            >
                                {showLines ? "📏 ON" : "📄 OFF"}
                            </button>
                        </div>
                    </div>
                    <div className="entry-input-group">
                        <input
                            type="text"
                            className={`entry-title-input font-${fontStyle}`}
                            placeholder={placeholders[selectedCategory].title}
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                        <textarea
                            ref={textareaRef}
                            placeholder={placeholders[selectedCategory].content}
                            className={`entry-textarea ${showLines ? 'lined' : ''} font-${fontStyle}`}
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            rows={7}
                        />
                    </div>
                </div>

                {
                    <div className="glass-card ai-feedback ai-feedback-banner">
                        {content.length === 0 ? (
                            '🤖 마이오 : "오늘 하루는 어땠어? 네 이야기를 들려줘! 🎧"'
                        ) : content.length < 30 ? (
                            '🤖 마이오 : "오, 대화의 시작이네! 조금 더 자세히 말해줄래? 🧐"'
                        ) : content.length < 100 ? (
                            '🤖 마이오 : "좋아! 너의 경험이 점점 그려지고 있어. 계속해봐! ✍️"'
                        ) : content.length < 150 ? (
                            '🤖 마이오 : "오오! 글에서 너만의 색깔이 묻어나기 시작했어! 🎨"'
                        ) : content.length < 200 ? (
                            '🤖 마이오 : "힘내! 너의 경험이 멋진 글로 완성되고 있어! 🌊"'
                        ) : (
                            '🤖 마이오 : "훌륭해! 너의 이야기가 의미있는 기록이 되고 있어! 🏆"'
                        )}
                    </div>
                }

                <div className="action-bar-horizontal">
                    <button
                        className="secondary-btn flex-1 relative-pos"
                        onClick={handleSave}
                        disabled={content.length === 0 || title.length === 0 || saveStatus !== 'idle'}
                    >
                        {saveStatus === 'idle' ? '💾 저장' :
                            saveStatus === 'saving' ? '⏳ 저장 중' : '✅ 완료'}
                    </button>
                    <button
                        className={`primary-btn flex-2 ${(content.length <= 10 || title.length === 0) ? 'disabled-opacity' : ''}`}
                        onClick={() => navigate('/analysis', {
                            state: {
                                title,
                                content,
                                category: selectedCategory
                            }
                        })}
                        disabled={content.length <= 10 || title.length === 0}
                    >
                        ✨ 역량 영양소 확인
                    </button>
                </div>
            </div>

            {/* Footer */}
        </div>
    );
};

export default EntryPage;

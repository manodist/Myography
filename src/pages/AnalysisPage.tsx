import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import WordMindMap from '../components/WordMindMap';
import '../styles/AnalysisPage.css';

const AnalysisPage: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    // Retrieve state passed from EntryPage, fallback to defaults if accessed directly
    const { title, content, category } = location.state || {
        title: '나의 첫 번째 이야기',
        content: '기록이 모여 역사가 됩니다.',
        category: 'diary'
    };

    return (
        <div className="animate-in form-container">
            <header className="section-header analysis-page-header">
                <h2 className="section-title">나의 역량 성장 리포트 📊</h2>
                <p className="subtitle">어떤 역량 영양소가 채워졌을까?</p>
            </header>

            {/* 3D Keyword Cloud Placeholder - Replaced with MindMap */}
            <div className="analysis-mindmap-container">
                <WordMindMap content={content} />
            </div>

            {/* Integrated Pros/Cons Analysis Card */}
            <div className="glass-card analysis-card">
                <div className="card-header">
                    <div>
                        <h3 className="card-title card-title-main">⚡ 역량 분석</h3>
                        <p className="card-subtitle">작성한 글을 통해 분석한 결과입니다.</p>
                    </div>
                </div>

                <div className="analysis-grid">
                    {/* Strengths Column */}
                    <div className="pros-column">
                        <h4 className="column-header pros">
                            <span className="text-1-2rem">👍</span> 강점 (Pros)
                        </h4>
                        <ul className="column-list">
                            <li>
                                <div className="bar-label-container">
                                    <span className="bar-label">협력적 소통 역량</span>
                                    <span className="bar-value pros">94%</span>
                                </div>
                                <div className="nutrient-bar-bg"><div className="nutrient-bar-fill pros w-94"></div></div>
                            </li>
                            <li>
                                <div className="bar-label-container">
                                    <span className="bar-label">창의적 사고</span>
                                    <span className="bar-value pros">92점</span>
                                </div>
                                <div className="nutrient-bar-bg"><div className="nutrient-bar-fill pros w-92"></div></div>
                            </li>
                            <li>
                                <div className="bar-label-container">
                                    <span className="bar-label">자기관리 역량</span>
                                    <span className="bar-value pros">85%</span>
                                </div>
                                <div className="nutrient-bar-bg"><div className="nutrient-bar-fill pros w-85"></div></div>
                            </li>
                        </ul>
                    </div>

                    {/* Weaknesses Column */}
                    <div className="cons-column">
                        <h4 className="column-header cons">
                            <span className="text-1-2rem">💊</span> 보완점 (Cons)
                        </h4>
                        <ul className="column-list">
                            <li>
                                <div className="bar-label-container">
                                    <span className="bar-label cons">지식정보처리 역량</span>
                                    <span className="bar-value cons">72%</span>
                                </div>
                                <div className="nutrient-bar-bg"><div className="nutrient-bar-fill cons w-72"></div></div>
                                <p className="cons-tip">
                                    정보 수집 후 분류 및 가공하는 연습이 조금 더 필요합니다.
                                </p>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Recommended Activities (Short-term Utility) */}
            <div className="glass-card login-card mission-card">
                <h3 className="card-title mission-title">💡 나를 위한 성장 미션</h3>
                <p className="mission-text">
                    와! 지식정보처리 역량이 쑥쑥 자라고 있어. **'양자역학 세특 보고서'**를 써보는 건 어때? 관련 도서 **[부분과 전체]**가 네 성장에 큰 도움이 될 거야!
                </p>
                <div className="badge-container">
                    <span className="goal-badge mission-badge">수행평가 꿀팁</span>
                    <span className="goal-badge mission-badge">꿈을 향한 발걸음</span>
                </div>
            </div>

            <button
                className="primary-btn start-story-btn"
                onClick={() => navigate('/story', { state: { title, content, category } })}
            >
                이 멋진 이야기를 기록하기
            </button>
        </div>
    );
};

export default AnalysisPage;

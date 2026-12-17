import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const StoryPage: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Retrieve passed state
    const { title, content } = location.state || {
        title: '나의 첫 번째 이야기',
        content: '평생 읽고, 쓰고, 보고, 듣고, 경험한 것들이 모여 지금의 나를 만든다고 생각해. 나는 오늘도 나의 소중한 역사를 이곳에 기록하고 있어...'
    };

    // Simulated "AI Insight" extraction (taking the first sentence or a fixed inspirational quote)
    const aiInsight = content.split('.')[0] + '...';

    return (
        <div className="animate-in form-container premium-layout-container">
            <header className="section-header text-center">
                <h2 className="section-title">나만의 소중한 자서전 ✍️</h2>
            </header>


            {/* Impressive Summary / AI Insight Section */}
            <div className="quote-banner-premium animate-in">
                <span className="quote-symbol-large">❝</span>
                <p className="story-excerpt-premium">
                    {aiInsight}
                </p>
                <div className="quote-footer">
                    <span className="quote-source">— 마이오가 발견한 당신의 문장</span>
                </div>
            </div>


            {/* Main Content Card - New Premium Manuscript Style */}
            <div className="manuscript-card animate-in">
                <div className="corner-line line-tl"></div>
                <div className="corner-line line-tr"></div>
                <div className="corner-line line-bl"></div>
                <div className="corner-line line-br"></div>

                <div className="manuscript-header-premium">
                    <span className="manuscript-subtitle-premium">MYOGRAPHY AUTHENTIC</span>
                    <h3 className="manuscript-title-premium">
                        {title}
                    </h3>
                </div>

                <div className="manuscript-content-premium">
                    <span className="drop-cap-premium">
                        {content.charAt(0)}
                    </span>
                    {content.slice(1)}
                </div>

                <div className="manuscript-footer-premium">
                    <div className="auth-stamp-premium">
                        Verified Archive
                    </div>
                </div>
            </div>

            <div className="glass-card ai-feedback ai-feedback-small">
                <p className="ai-feedback-text-small">
                    🤖 마이오: "이 문장에 '창의성'이라는 너만의 색깔을 조금 더 입혀볼까? 훨씬 더 멋진 이야기가 될 거야!"
                </p>
            </div>

            <button className="primary-btn full-width-btn" onClick={() => navigate('/archive')}>
                자서전 보관함으로 이동하기 📚
            </button>
        </div>
    );
};

export default StoryPage;

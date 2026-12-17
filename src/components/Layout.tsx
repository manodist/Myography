import React from 'react';

interface LayoutProps {
    children: React.ReactNode;
}

import { useNavigate } from 'react-router-dom';

const Layout: React.FC<LayoutProps> = ({ children }) => {
    const navigate = useNavigate();

    return (
        <div className="layout-container">
            <header className="header header-grid">
                {/* Left: Navigation Arrows */}
                <div className="nav-arrows-container">
                    <button
                        onClick={() => navigate(-1)}
                        className="nav-btn-ghost"
                        aria-label="Go Back"
                        title="뒤로 가기"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
                    </button>
                    <button
                        onClick={() => navigate('/entry')}
                        className="nav-btn-ghost"
                        aria-label="Home"
                        title="홈으로 가기"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
                    </button>
                    <button
                        onClick={() => navigate(1)}
                        className="nav-btn-ghost"
                        aria-label="Go Forward"
                        title="앞으로 가기"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
                    </button>
                </div>

                {/* Center: Brand Title */}
                <h1
                    className="brand-title brand-title-clickable"
                    onClick={() => navigate('/login')}
                    title="마이오그래피 - 로그인 화면으로 이동"
                >
                    {"MYography".split("").map((char, index) => (
                        <span key={index} className="logo-letter">
                            {char}
                        </span>
                    ))}
                </h1>

                {/* Right: Spacer to balance layout */}
                <div></div>
            </header>
            <main className="main-content">
                {children}
            </main>
        </div>
    );
};

export default Layout;

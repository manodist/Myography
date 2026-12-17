import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage: React.FC = () => {
    const navigate = useNavigate();
    const [userId, setUserId] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = () => {
        // Check local storage for registered user
        const storedUserStr = localStorage.getItem('user_' + userId);
        let isAuthenticated = false;

        if (storedUserStr) {
            const storedUser = JSON.parse(storedUserStr);
            if (storedUser.password === password) {
                isAuthenticated = true;
            }
        }

        if (userId === 'admin' && password === 'admin') {
            isAuthenticated = true;
        }

        if (isAuthenticated) {
            navigate('/entry');
        } else {
            setError('아이디 또는 비밀번호가 일치하지 않습니다.');
        }
    };

    return (
        <div className="animate-in form-container login-card glass-card auth-square-layout">
            <header className="header">
                <h1 className="brand-title">마이오그래피</h1>
                <p className="subtitle">모든 경험과 기록이 나를 만든다.</p>
            </header>

            <div className="form-container">
                <input
                    type="text"
                    placeholder="아이디"
                    className="glass-card input-field"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="비밀번호"
                    className="glass-card input-field"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {error && <p className="error-text">{error}</p>}

                <button className="primary-btn full-width-btn mt-10 p-15" onClick={handleLogin}>
                    로그인 하기
                </button>
            </div>

            <p className="signup-text">
                처음이신가요? <span className="accent-text clickable" onClick={() => navigate('/register')}>회원가입</span>
            </p>
        </div>
    );
};

export default LoginPage;

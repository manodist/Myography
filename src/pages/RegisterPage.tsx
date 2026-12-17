import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RegisterPage: React.FC = () => {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [userId, setUserId] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');

    const handleRegister = () => {
        if (!name || !userId || !password || !confirmPassword) {
            setError('모든 항목을 입력해주세요.');
            return;
        }

        if (password !== confirmPassword) {
            setError('비밀번호가 일치하지 않습니다.');
            return;
        }

        // Simulate registration success
        const newUser = { name, userId, password };
        localStorage.setItem('user_' + userId, JSON.stringify(newUser));

        alert('회원가입이 완료되었습니다! 로그인 해주세요.');
        navigate('/');
    };

    return (
        <div className="animate-in form-container login-card glass-card">
            <header className="header">
                <h1 className="brand-title">MYography</h1>
                <p className="subtitle">나만의 이야기가 시작되는 곳</p>
            </header>

            <div className="form-container">
                <input
                    type="text"
                    placeholder="이름"
                    className="glass-card input-field"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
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
                <input
                    type="password"
                    placeholder="비밀번호 확인"
                    className="glass-card input-field"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />

                {error && <p className="error-text">{error}</p>}

                <button className="primary-btn mt-10 p-15" onClick={handleRegister}>
                    회원가입 하기
                </button>
            </div>

            <p className="signup-text">
                이미 계정이 있으신가요? <span className="accent-text clickable" onClick={() => navigate('/')}>로그인</span>
            </p>
        </div>
    );
};

export default RegisterPage;

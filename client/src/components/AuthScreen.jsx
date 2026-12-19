import React, { useState } from 'react';
import './AuthScreen.css';

const AuthScreen = ({ onLogin }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  // Valid room codes - only Anupam (111998) and Anku (081999) are allowed
  const VALID_CODES = ['111998', '081999'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (VALID_CODES.includes(code)) {
      setError('');
      onLogin(code);
    } else if (code.length > 0) {
      setError('Invalid code. Use 111998 (Anupam) or 081999 (Anku)');
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 6);
    setCode(value);
    if (error) setError('');
  };

  return (
    <div className="auth-container">
      <h1 className="auth-title">Anonymous Chat Room</h1>
      <p className="auth-subtitle">Enter room code to join the chat</p>

      <form onSubmit={handleSubmit}>
        <div className="input-container">
          <div className="input-label">Room Code</div>
          <input
            type="text"
            value={code}
            onChange={handleInputChange}
            placeholder="______"
            className="code-input"
            maxLength={6}
          />
        </div>

        {error && <div className="error-message">{error}</div>}

        <button type="submit" className="btn btn-primary enter-btn">
          💬 Enter Chat
        </button>
      </form>
    </div>
  );
};

export default AuthScreen;
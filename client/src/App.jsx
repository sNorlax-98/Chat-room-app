import React, { useState, useEffect } from 'react';
import AuthScreen from './components/AuthScreen';
import ChatRoom from './components/ChatRoom';
import './App.css';

function App() {
  const [userCode, setUserCode] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedCode = localStorage.getItem('userCode');
    if (savedCode) {
      setUserCode(savedCode);
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (code) => {
    setUserCode(code);
    localStorage.setItem('userCode', code);
  };

  const handleLogout = () => {
    localStorage.removeItem('userCode');
    setUserCode(null);
  };

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-bubble">
          <span className="bubble">✦</span>
          <span className="bubble">⋆</span>
          <span className="bubble">✦</span>
        </div>
        <p className="loading-text">Loading your chat...</p>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="floating-shapes">
        <div className="shape shape-1">♡</div>
        <div className="shape shape-2">✧</div>
        <div className="shape shape-3">⋆</div>
        <div className="shape shape-4">✦</div>
        <div className="shape shape-5">★</div>
      </div>

      {userCode ? (
        <ChatRoom code={userCode} onLogout={handleLogout} />
      ) : (
        <AuthScreen onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
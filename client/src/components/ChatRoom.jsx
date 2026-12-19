import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import MessageList from './MessageList';
import './ChatRoom.css';

const ChatRoom = ({ code, onLogout }) => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [userName, setUserName] = useState(`User-${code.slice(0, 3)}`);
  const messagesEndRef = useRef(null);

  const socket = useRef(null);

  useEffect(() => {
    // Connect to socket server
    socket.current = io('http://localhost:5000');

    socket.current.emit('join', { code });

    socket.current.on('unreadMessages', (unreadMessages) => {
      setMessages(unreadMessages);
    });

    socket.current.on('newMessage', (message) => {
      setMessages(prev => [...prev, message]);
    });

    socket.current.on('userJoined', (data) => {
      const joinMessage = {
        content: `${data.senderName} joined the chat`,
        senderCode: 'system',
        senderName: 'System',
        timestamp: new Date(),
        _id: 'system-' + Date.now(),
      };
      setMessages(prev => [...prev, joinMessage]);
    });

    // Cleanup on unmount
    return () => {
      if (socket.current) {
        socket.current.disconnect();
      }
    };
  }, [code]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      socket.current.emit('message', { content: inputValue.trim() });
      setInputValue('');
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h2 className="chat-title">💬 Chat Room</h2>
        <span className="chat-room-code">{code}</span>
        <button className="btn btn-secondary leave-btn" onClick={onLogout}>
          Leave
        </button>
      </div>

      <MessageList messages={messages} endRef={messagesEndRef} userCode={code} />

      <form className="chat-input" onSubmit={handleSendMessage}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type a message..."
          className="input-field"
          autoFocus
        />
        <button type="submit" className="send-btn">
          Send
        </button>
      </form>
    </div>
  );
};

export default ChatRoom;
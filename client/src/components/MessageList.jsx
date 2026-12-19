import React from 'react';
import './MessageList.css';

const MessageItem = ({ message, userCode }) => {
  const isSystem = message.senderCode === 'system';
  const isOwn = message.senderCode === userCode;

  const messageClass = isSystem
    ? 'message-item system'
    : isOwn
    ? 'message-item own'
    : 'message-item';

  return (
    <div className="message-container">
      {!isOwn && !isSystem && (
        <span className="sender-name">{message.senderName}</span>
      )}
      <div className={messageClass}>
        <div className="message-content">{message.content}</div>
        <div className="message-time">
          {new Date(message.timestamp).toLocaleTimeString()}
        </div>
      </div>
    </div>
  );
};

const MessageList = ({ messages, endRef, userCode }) => {
  return (
    <div className="messages-container">
      {messages.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">💬</div>
          <p>No messages yet. Start a conversation!</p>
        </div>
      ) : (
        messages.map((message, index) => (
          <MessageItem key={message._id || index} message={message} userCode={userCode} />
        ))
      )}
      <div ref={endRef} />
    </div>
  );
};

export default MessageList;
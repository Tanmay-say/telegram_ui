'use client';

import React from 'react';
import { Bot } from 'lucide-react';

interface TypingIndicatorProps {
  isVisible: boolean;
}

export const TypingIndicator: React.FC<TypingIndicatorProps> = ({ isVisible }) => {
  if (!isVisible) return null;

  return (
    <div className="typing-indicator">
      <div className="message ai-message">
        <div className="message-avatar">
          <Bot className="w-5 h-5 text-white" />
        </div>
        <div className="message-content">
          <div className="message-bubble typing">
            <div className="typing-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <span className="typing-text">Whale AI is thinking...</span>
          </div>
        </div>
      </div>
    </div>
  );
};

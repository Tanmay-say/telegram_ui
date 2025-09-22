'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Header } from '@/components/Header';
import { ChatMessage } from '@/components/ChatMessage';
import { TypingIndicator } from '@/components/TypingIndicator';
import { QuickActions } from '@/components/QuickActions';
import { ChatInput } from '@/components/ChatInput';
import { Toast } from '@/components/Toast';
import { telegramService } from '@/lib/telegram';
import { quickActionMessages } from '@/lib/mockResponses';
import { ChatMessage as ChatMessageType, WhaleAIResponse } from '@/types/telegram';

export default function Home() {
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info'; isVisible: boolean }>({
    message: '',
    type: 'info',
    isVisible: false
  });

  const chatMessagesRef = useRef<HTMLDivElement>(null);

  // Initialize with welcome message
  useEffect(() => {
    const welcomeMessage: ChatMessageType = {
      id: 'welcome',
      content: "Welcome to WhaleTracker.AI! 🐋 I'm here to help you understand whale wallet activity and crypto market movements. Ask me about any wallet address or recent whale transactions!",
      type: 'ai',
      timestamp: new Date()
    };
    setMessages([welcomeMessage]);

    // Show demo mode notification if applicable
    if (telegramService.isDemo) {
      setTimeout(() => {
        showToast('Running in demo mode', 'info');
      }, 1000);
    }
  }, []);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (chatMessagesRef.current) {
      chatMessagesRef.current.scrollTop = chatMessagesRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    setToast({ message, type, isVisible: true });
  };

  const hideToast = () => {
    setToast(prev => ({ ...prev, isVisible: false }));
  };

  const addMessage = (content: string, type: 'user' | 'ai'): void => {
    const newMessage: ChatMessageType = {
      id: Date.now().toString(),
      content,
      type,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, newMessage]);
  };

  const handleQuickAction = (action: string) => {
    const message = quickActionMessages[action as keyof typeof quickActionMessages];
    if (message) {
      handleSendMessage(message);
    }
  };

  const handleSendMessage = async (message: string) => {
    if (isTyping) return;

    // Add user message
    addMessage(message, 'user');
    
    // Show typing indicator
    setIsTyping(true);

    try {
      // Call API
      const response = await fetch('/api/whale-ai', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': telegramService.tg ? `Bearer ${telegramService.tg.initData}` : ''
        },
        body: JSON.stringify({
          message,
          user: telegramService.user
        })
      });

      const data: WhaleAIResponse = await response.json();

      if (data.success) {
        addMessage(data.response, 'ai');
      } else {
        throw new Error(data.error || 'Failed to get response');
      }

    } catch (error) {
      console.error('Error sending message:', error);
      showToast('Failed to get response. Please try again.', 'error');
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="app">
      <Header />
      
      <main className="chat-container">
        <div className="chat-messages" ref={chatMessagesRef}>
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
          <TypingIndicator isVisible={isTyping} />
        </div>
      </main>

      <QuickActions onActionClick={handleQuickAction} />
      
      <ChatInput 
        onSendMessage={handleSendMessage}
        disabled={isTyping}
        placeholder="Ask about whale moves..."
      />

      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={hideToast}
      />
    </div>
  );
}

'use client';

import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <svg className="whale-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path 
              d="M3 12c0-4.418 3.582-8 8-8s8 3.582 8 8c0 1.5-.4 2.9-1.1 4.1l2.1 2.1c.6-.6 1-1.4 1-2.2 0-1.7-1.3-3-3-3s-3 1.3-3 3c0 .8.4 1.6 1 2.2l-2.1-2.1c-1.2.7-2.6 1.1-4.1 1.1-4.418 0-8-3.582-8-8z" 
              fill="currentColor"
            />
            <circle cx="8" cy="10" r="1.5" fill="white"/>
          </svg>
          <h1>WhaleTracker.AI</h1>
        </div>
        <div className="status-indicator online"></div>
      </div>
    </header>
  );
};

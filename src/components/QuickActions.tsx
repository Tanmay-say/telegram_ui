'use client';

import React from 'react';
import { BarChart3, Search, TrendingUp } from 'lucide-react';

interface QuickActionsProps {
  onActionClick: (action: string) => void;
}

const quickActions = [
  {
    id: 'latest',
    icon: BarChart3,
    label: 'Latest Whale Moves',
    emoji: '📊'
  },
  {
    id: 'wallet',
    icon: Search,
    label: 'Explain a Wallet',
    emoji: '🔍'
  },
  {
    id: 'sentiment',
    icon: TrendingUp,
    label: 'Market Sentiment',
    emoji: '📈'
  }
];

export const QuickActions: React.FC<QuickActionsProps> = ({ onActionClick }) => {
  return (
    <div className="quick-actions">
      {quickActions.map((action) => (
        <button
          key={action.id}
          className="quick-action-btn"
          onClick={() => onActionClick(action.id)}
        >
          <span>{action.emoji}</span>
          {action.label}
        </button>
      ))}
    </div>
  );
};

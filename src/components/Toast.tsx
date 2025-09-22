'use client';

import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'info';
  isVisible: boolean;
  onClose: () => void;
  autoHideDelay?: number;
}

export const Toast: React.FC<ToastProps> = ({ 
  message, 
  type, 
  isVisible, 
  onClose, 
  autoHideDelay = 5000 
}) => {
  const [shouldShow, setShouldShow] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setShouldShow(true);
      
      if (autoHideDelay > 0) {
        const timer = setTimeout(() => {
          onClose();
        }, autoHideDelay);
        
        return () => clearTimeout(timer);
      }
    } else {
      setShouldShow(false);
    }
  }, [isVisible, onClose, autoHideDelay]);

  if (!isVisible && !shouldShow) return null;

  return (
    <div className={`toast ${type} ${isVisible ? 'show' : ''}`}>
      <div className="toast-content">
        <span className="toast-message">{message}</span>
        <button className="toast-close" onClick={onClose}>
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

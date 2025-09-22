// Telegram Mini App initialization
let tg = window.Telegram?.WebApp;
let user = null;

// Initialize Telegram Mini App
function initTelegramApp() {
    if (tg) {
        tg.ready();
        tg.expand();
        
        // Set theme
        tg.setHeaderColor('#667eea');
        tg.setBackgroundColor('#ffffff');
        
        // Get user info
        user = tg.initDataUnsafe?.user;
        console.log('Telegram user:', user);
        
        // Enable closing confirmation
        tg.enableClosingConfirmation();
        
        // Handle back button
        tg.BackButton.onClick(() => {
            tg.close();
        });
        
        // Show back button if needed
        if (tg.platform !== 'unknown') {
            tg.BackButton.show();
        }
    } else {
        console.log('Running in demo mode - Telegram WebApp not available');
    }
}

// Chat functionality
class WhaleTrackerChat {
    constructor() {
        this.chatMessages = document.getElementById('chatMessages');
        this.messageInput = document.getElementById('messageInput');
        this.sendButton = document.getElementById('sendButton');
        this.typingIndicator = document.getElementById('typingIndicator');
        this.toast = document.getElementById('toast');
        this.quickActionBtns = document.querySelectorAll('.quick-action-btn');
        
        this.isTyping = false;
        this.demoMode = !tg || tg.platform === 'unknown';
        
        this.initEventListeners();
        this.initQuickActions();
        
        // Show demo notice if in demo mode
        if (this.demoMode) {
            setTimeout(() => {
                this.showToast('Running in demo mode', 'success');
            }, 1000);
        }
    }
    
    initEventListeners() {
        // Send button click
        this.sendButton.addEventListener('click', () => this.sendMessage());
        
        // Enter key press
        this.messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });
        
        // Input changes
        this.messageInput.addEventListener('input', () => {
            this.updateSendButton();
        });
        
        // Toast close
        const toastClose = this.toast.querySelector('.toast-close');
        toastClose.addEventListener('click', () => this.hideToast());
        
        // Auto-hide toast after 5 seconds
        this.toastTimeout = null;
    }
    
    initQuickActions() {
        this.quickActionBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const action = btn.dataset.action;
                this.handleQuickAction(action);
            });
        });
    }
    
    handleQuickAction(action) {
        const quickMessages = {
            latest: "Show me the latest whale moves",
            wallet: "I want to analyze a specific wallet address",
            sentiment: "What's the current market sentiment from whale activity?"
        };
        
        const message = quickMessages[action];
        if (message) {
            this.messageInput.value = message;
            this.sendMessage();
        }
    }
    
    updateSendButton() {
        const hasText = this.messageInput.value.trim().length > 0;
        this.sendButton.disabled = !hasText || this.isTyping;
    }
    
    async sendMessage() {
        const message = this.messageInput.value.trim();
        if (!message || this.isTyping) return;
        
        // Add user message to chat
        this.addMessage(message, 'user');
        
        // Clear input
        this.messageInput.value = '';
        this.updateSendButton();
        
        // Show typing indicator
        this.showTypingIndicator();
        
        try {
            // Send to backend or use demo response
            const response = await this.getAIResponse(message);
            this.hideTypingIndicator();
            this.addMessage(response, 'ai');
        } catch (error) {
            this.hideTypingIndicator();
            this.showToast('Failed to get response. Please try again.', 'error');
            console.error('Error getting AI response:', error);
        }
        
        // Scroll to bottom
        this.scrollToBottom();
    }
    
    async getAIResponse(message) {
        if (this.demoMode) {
            // Demo mode - return mock responses
            return this.getMockResponse(message);
        }
        
        try {
            // Real API call
            const response = await fetch('/api/whale-ai', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': tg ? `Bearer ${tg.initData}` : ''
                },
                body: JSON.stringify({
                    message: message,
                    user: user
                })
            });
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            
            const data = await response.json();
            return data.response || 'Sorry, I couldn\'t process that request.';
        } catch (error) {
            // Fallback to demo mode on API error
            console.warn('API unavailable, falling back to demo mode:', error);
            return this.getMockResponse(message);
        }
    }
    
    getMockResponse(message) {
        return new Promise((resolve) => {
            // Simulate API delay
            setTimeout(() => {
                const responses = this.generateMockResponse(message);
                resolve(responses);
            }, 1500 + Math.random() * 1000);
        });
    }
    
    generateMockResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        if (lowerMessage.includes('latest') || lowerMessage.includes('whale moves')) {
            return `🐋 **Latest Whale Activity** (Last 24h)

• **$ETH**: Large whale moved 15,000 ETH ($24.5M) to Binance
• **$BTC**: Whale accumulated 500 BTC ($21.8M) from multiple exchanges  
• **$USDC**: 50M USDC transferred between major wallets

📊 **Analysis**: Recent moves suggest institutional accumulation phase. Whale confidence appears strong despite market volatility.

Would you like me to analyze any specific wallet or transaction?`;
        }
        
        if (lowerMessage.includes('wallet') || lowerMessage.includes('address')) {
            return `🔍 **Wallet Analysis Ready**

Please share the wallet address you'd like me to analyze. I can provide:

• Transaction history & patterns
• Token holdings breakdown  
• Whale behavior classification
• Recent activity timeline
• Risk assessment

Just paste the wallet address (0x...) and I'll give you a comprehensive analysis! 📈`;
        }
        
        if (lowerMessage.includes('sentiment') || lowerMessage.includes('market')) {
            return `📈 **Current Whale Sentiment**: **CAUTIOUSLY BULLISH**

**Sentiment Indicators:**
• 🟢 Accumulation Score: 7.2/10
• 🟡 Activity Level: Moderate
• 🟢 HODLing Ratio: 68%
• 🟡 Exchange Flows: Mixed signals

**Key Insights:**
• Whales are accumulating during dips
• Long-term holders remain strong
• Some profit-taking at resistance levels
• Overall bias toward accumulation

*Last updated: 2 hours ago*

Want details on specific tokens or timeframes?`;
        }
        
        if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
            return `Hello! 👋 I'm WhaleTracker.AI, your crypto whale activity assistant. 

I can help you:
🐋 Track large wallet movements
📊 Analyze whale behavior patterns  
💰 Monitor significant transactions
📈 Assess market sentiment from whale activity

What would you like to explore today?`;
        }
        
        // Default responses for various patterns
        const defaultResponses = [
            `🐋 That's an interesting question! While I don't have specific data on that right now, I can help you with whale wallet analysis, recent large transactions, and market sentiment based on whale activity. 

What specific aspect of whale behavior would you like to explore?`,
            
            `📊 I'm designed to track and explain whale wallet activity. For the most accurate analysis, could you provide:

• A specific wallet address to analyze
• A particular token you're interested in  
• A timeframe you want to examine

This helps me give you more targeted insights! 🎯`,
            
            `🔍 Great question! I specialize in whale activity analysis. I can provide insights on:

• Large transaction movements (>$1M)
• Whale accumulation/distribution patterns
• Market sentiment from whale behavior
• Specific wallet deep-dives

What area interests you most?`
        ];
        
        return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }
    
    addMessage(content, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}-message`;
        
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        if (type === 'user') {
            messageDiv.innerHTML = `
                <div class="message-avatar">
                    <svg class="ai-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor"/>
                    </svg>
                </div>
                <div class="message-content">
                    <div class="message-bubble">${this.escapeHtml(content)}</div>
                    <div class="message-time">${time}</div>
                </div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div class="message-avatar">
                    <svg class="ai-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" fill="currentColor"/>
                    </svg>
                </div>
                <div class="message-content">
                    <div class="message-bubble">${this.formatMessage(content)}</div>
                    <div class="message-time">${time}</div>
                </div>
            `;
        }
        
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }
    
    formatMessage(content) {
        // Convert markdown-like formatting to HTML
        return content
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/\n/g, '<br>');
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    showTypingIndicator() {
        this.isTyping = true;
        this.typingIndicator.style.display = 'block';
        this.updateSendButton();
        this.scrollToBottom();
    }
    
    hideTypingIndicator() {
        this.isTyping = false;
        this.typingIndicator.style.display = 'none';
        this.updateSendButton();
    }
    
    scrollToBottom() {
        setTimeout(() => {
            this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        }, 100);
    }
    
    showToast(message, type = 'error') {
        const toastMessage = this.toast.querySelector('.toast-message');
        toastMessage.textContent = message;
        
        this.toast.className = `toast ${type}`;
        this.toast.classList.add('show');
        
        // Clear existing timeout
        if (this.toastTimeout) {
            clearTimeout(this.toastTimeout);
        }
        
        // Auto-hide after 5 seconds
        this.toastTimeout = setTimeout(() => {
            this.hideToast();
        }, 5000);
    }
    
    hideToast() {
        this.toast.classList.remove('show');
        if (this.toastTimeout) {
            clearTimeout(this.toastTimeout);
            this.toastTimeout = null;
        }
    }
}

// Utility functions
function formatNumber(num) {
    if (num >= 1e9) return (num / 1e9).toFixed(1) + 'B';
    if (num >= 1e6) return (num / 1e6).toFixed(1) + 'M';
    if (num >= 1e3) return (num / 1e3).toFixed(1) + 'K';
    return num.toString();
}

function formatCurrency(amount, currency = 'USD') {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    }).format(amount);
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initTelegramApp();
    window.whaleChat = new WhaleTrackerChat();
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && tg) {
        tg.ready();
    }
});

// Handle orientation changes on mobile
window.addEventListener('orientationchange', () => {
    setTimeout(() => {
        if (window.whaleChat) {
            window.whaleChat.scrollToBottom();
        }
    }, 500);
});

// Export for potential external use
window.WhaleTrackerAPI = {
    sendMessage: (message) => {
        if (window.whaleChat) {
            window.whaleChat.messageInput.value = message;
            window.whaleChat.sendMessage();
        }
    },
    
    showToast: (message, type) => {
        if (window.whaleChat) {
            window.whaleChat.showToast(message, type);
        }
    },
    
    isReady: () => {
        return !!window.whaleChat;
    }
};

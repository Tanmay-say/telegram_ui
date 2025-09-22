export const generateMockResponse = (message: string): string => {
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
};

export const quickActionMessages = {
  latest: "Show me the latest whale moves",
  wallet: "I want to analyze a specific wallet address",
  sentiment: "What's the current market sentiment from whale activity?"
};

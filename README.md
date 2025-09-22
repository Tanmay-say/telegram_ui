# WhaleTracker.AI - Telegram Mini App

A professional Telegram Mini App built with Next.js that provides AI-powered whale wallet activity tracking and analysis.

## 🚀 Features

- **Modern Next.js Architecture**: Built with React 18, TypeScript, and Next.js 14
- **Telegram Mini App Integration**: Full SDK integration with user authentication
- **Professional UI**: Clean, responsive design optimized for mobile and desktop
- **Real-time Chat Interface**: Smooth messaging experience with typing indicators
- **Smart Mock Responses**: Intelligent demo mode with context-aware responses
- **API Ready**: Production-ready API endpoints for whale tracking integration
- **TypeScript Support**: Full type safety throughout the application
- **Responsive Design**: Mobile-first approach with desktop scaling

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **UI**: React 18 with Lucide React icons
- **Styling**: CSS Modules with responsive design
- **Integration**: Telegram Mini App SDK
- **Deployment**: Static export ready for CDN deployment

## 📦 Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd whaletracker-telegram-mini-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to `http://localhost:3000`

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout with Telegram SDK
│   └── page.tsx           # Main chat interface
├── components/            # Reusable React components
│   ├── Header.tsx         # App header with logo
│   ├── ChatMessage.tsx    # Individual message component
│   ├── TypingIndicator.tsx # Typing animation
│   ├── QuickActions.tsx   # Action buttons
│   ├── ChatInput.tsx      # Message input field
│   └── Toast.tsx          # Notification component
├── lib/                   # Utility libraries
│   ├── telegram.ts        # Telegram SDK service
│   └── mockResponses.ts   # Demo mode responses
├── pages/api/             # Next.js API routes
│   └── whale-ai.ts        # Main AI endpoint
└── types/                 # TypeScript definitions
    └── telegram.ts        # Telegram & app types
```

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file for production configuration:

```env
# Production API Configuration
AI_SERVICE_API_KEY=your_ai_service_key
TELEGRAM_BOT_TOKEN=your_bot_token

# Optional: Custom API endpoints
WHALE_API_ENDPOINT=https://your-api.com
```

### Telegram Mini App Setup

1. **Create a Telegram Bot**: Contact @BotFather on Telegram
2. **Set Mini App URL**: Use `/setmenubutton` command
3. **Configure Domain**: Add your domain to bot settings
4. **Deploy**: Use static export for CDN deployment

## 🚀 Deployment

### Static Export (Recommended for Telegram)

```bash
# Build and export static files
npm run build
npm run export

# Deploy the 'out' folder to your CDN/hosting
```

### Vercel Deployment

```bash
# Deploy to Vercel
vercel --prod
```

### Custom Server

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 🎨 Customization

### Styling
- Modify `src/app/globals.css` for global styles
- Update color scheme in CSS custom properties
- Responsive breakpoints in media queries

### Branding
- Replace whale icon in `Header.tsx`
- Update app name and colors
- Customize manifest.json for PWA

### AI Integration
- Replace mock responses in `src/pages/api/whale-ai.ts`
- Add your AI service integration
- Configure authentication and rate limiting

## 📱 Telegram Mini App Features

- **User Authentication**: Automatic Telegram user integration
- **Theme Adaptation**: Respects Telegram's light/dark theme
- **Native Controls**: Back button and main button integration
- **Closing Confirmation**: Prevents accidental app closure
- **Responsive Layout**: Adapts to Telegram's viewport changes

## 🔒 Security

- **Input Validation**: All user inputs are sanitized
- **CSRF Protection**: Built-in Next.js security features
- **Rate Limiting**: Implement in production API routes
- **Telegram Validation**: Verify initData in production

## 📊 Demo Mode

The app includes intelligent demo responses for:
- Latest whale movements
- Wallet analysis requests  
- Market sentiment queries
- General whale tracking questions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For issues and questions:
- Create an issue on GitHub
- Check the Telegram Mini App documentation
- Review Next.js documentation

## 🔮 Roadmap

- [ ] Real AI service integration
- [ ] Advanced whale analytics
- [ ] Push notifications
- [ ] Multi-language support
- [ ] Advanced charting
- [ ] Portfolio tracking

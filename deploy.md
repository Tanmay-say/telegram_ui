# Quick Deployment Guide

## For Vercel Deployment:
```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy to production
vercel --prod
```

## For Static Hosting (Netlify, GitHub Pages):
```bash
# Build static version
npm run build
npm run export

# The 'out' folder contains your static app
# Upload this folder to your hosting service
```

## For Testing Locally:
```bash
# Development server (already running)
npm run dev

# Production build test
npm run build
npm run start
```

## Telegram Bot Setup Commands:
1. `/newbot` - Create new bot
2. `/setmenubutton` - Set Mini App URL
3. `/setdescription` - Set bot description
4. `/setcommands` - Set bot commands
5. `/setabouttext` - Set about text

## Your Mini App URL will be:
- Vercel: `https://your-app-name.vercel.app`
- Netlify: `https://your-app-name.netlify.app`
- Custom: `https://your-domain.com`

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // Enable static export for Telegram Mini Apps
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  // Configure for Telegram Mini App deployment
  assetPrefix: process.env.NODE_ENV === 'production' ? '/whaletracker-mini-app' : '',
  basePath: process.env.NODE_ENV === 'production' ? '/whaletracker-mini-app' : '',
  // Disable server-side features for static export
  experimental: {
    appDir: true
  }
}

module.exports = nextConfig

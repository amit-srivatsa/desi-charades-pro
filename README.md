<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />

# Desi Charades Pro

A sleek, fast, and completely static browser-based charades game optimized for Indian pop culture and figures.
</div>

## Overview
Desi Charades Pro was built with React, Vite, and Tailwind CSS. It features dynamic timers, a custom glassmorphism UI, cryptic hint mechanics, and a fluid responsive design meant to be played on a single screen passed between players.

## Local Development
Since the app relies entirely on a localized static database (`constants.ts`), it requires zero API keys or backend configuration.

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the dev server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

## Deployment
This repository is configured for out-of-the-box, zero-config deployment on [Vercel](https://vercel.com).
- Simply import the repository in your Vercel dashboard.
- Vercel will auto-detect Vite and apply the optimal build settings.
- We've included a `vercel.json` to ensure clean client-side SPA routing.

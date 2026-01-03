# Deployment Guide

## Deploy to Vercel (Recommended - Easiest for Next.js)

### Option 1: Deploy via Vercel Website (Easiest)

1. **Push your code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Go to Vercel:**
   - Visit https://vercel.com
   - Sign up/Login with GitHub
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"

3. **Your app will be live in ~2 minutes!**

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **Follow the prompts** - it will ask you to login and configure

4. **For production:**
   ```bash
   vercel --prod
   ```

## Alternative: Deploy to Netlify

1. **Install Netlify CLI:**
   ```bash
   npm i -g netlify-cli
   ```

2. **Build and deploy:**
   ```bash
   npm run build
   netlify deploy --prod
   ```

## Environment Variables (if needed)

If you add any API keys later:
- Vercel: Project Settings → Environment Variables
- Netlify: Site Settings → Environment Variables

## Your app will be live at:
- Vercel: `https://your-project-name.vercel.app`
- Netlify: `https://your-project-name.netlify.app`



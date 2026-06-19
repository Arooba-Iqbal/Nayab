# Deployment Guide — Nishat Linen Website

## Option 1: Netlify (Recommended — Free)

### Method A: Drag & Drop (Easiest)
1. Run `npm run build`
2. Go to https://netlify.com and sign in
3. Drag the `dist/` folder to the Netlify dashboard
4. Your site is live instantly!

### Method B: Netlify CLI
```bash
# Install Netlify CLI globally
npm install -g netlify-cli

# Log in to Netlify
netlify login

# Deploy
netlify deploy --dir=dist --prod
```

## Option 2: Vercel (Free)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy (follow prompts)
vercel --prod
```

## Option 3: GitHub Pages
```bash
# Add gh-pages
npm install gh-pages --save-dev

# Add to package.json scripts:
# "deploy": "gh-pages -d dist"

# Deploy
npm run build && npm run deploy
```

## Option 4: Self-hosted / VPS
```bash
npm run build
# Upload the `dist/` folder to your web server
# Set up nginx to serve index.html for all routes
```

## Environment Variables
Create a `.env` file for payment configuration:
```
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxxxxxxxxx
```

# SnapChain Deployment Guide

This guide covers multiple deployment options for SnapChain, from quick deployments to production-ready hosting.

## 🚀 Quick Deployment Options

### 1. Vercel (Recommended - Easiest)

Vercel is built by the Next.js team and offers the best Next.js experience:

**Option A: Deploy via Git (Recommended)**

1. Push your code to GitHub/GitLab/Bitbucket
2. Go to [vercel.com](https://vercel.com) and sign up
3. Click "New Project" → Import your repository
4. Configure environment variables:
   - `NEXT_PUBLIC_REOWN_PROJECT_ID=your-project-id`
5. Click "Deploy"

**Option B: Deploy via CLI**

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy from project root
vercel

# Follow the prompts:
# - Set up and deploy? Y
# - Which scope? (your account)
# - Link to existing project? N
# - Project name: snapchain
# - Directory: ./
# - Override settings? N

# Add environment variables
vercel env add NEXT_PUBLIC_REOWN_PROJECT_ID
# Enter your Reown Project ID when prompted

# Redeploy with env vars
vercel --prod
```

**Result**: Your app will be live at `https://snapchain-xxx.vercel.app`

### 2. Netlify

Great alternative with similar features:

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com) → "Add new site"
3. Connect your repository
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. Environment variables → Add:
   - `NEXT_PUBLIC_REOWN_PROJECT_ID=your-project-id`
6. Deploy

### 3. Railway

Modern hosting platform with easy deployment:

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway init
railway up

# Add environment variables
railway variables set NEXT_PUBLIC_REOWN_PROJECT_ID=your-project-id
```

## 🏢 Production Deployment Options

### 4. AWS Amplify

Enterprise-grade hosting with AWS integration:

1. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
2. Choose "Host web app" → Connect repository
3. Build settings:
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm install
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```
4. Environment variables → Add your Reown Project ID

### 5. Digital Ocean App Platform

1. Go to [Digital Ocean](https://cloud.digitalocean.com/apps)
2. Create App → From GitHub repository
3. Configure:
   - Run command: `npm start`
   - Build command: `npm run build`
   - Environment variables: Add Reown Project ID

### 6. Self-Hosted (VPS/Docker)

**Docker Deployment:**

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine AS dependencies
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:18-alpine AS builder
WORKDIR /app
COPY . .
RUN npm ci
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT 3000

CMD ["node", "server.js"]
```

Update `next.config.ts`:
```typescript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  experimental: {
    outputFileTracingRoot: __dirname,
  },
}

export default nextConfig
```

**Deploy:**
```bash
# Build image
docker build -t snapchain .

# Run container
docker run -p 3000:3000 -e NEXT_PUBLIC_REOWN_PROJECT_ID=your-project-id snapchain
```

## 🔧 Pre-Deployment Checklist

### 1. Get a Real Reown Project ID

⚠️ **Critical**: Replace the demo Project ID before production!

1. Go to [https://cloud.reown.com](https://cloud.reown.com)
2. Create account → New Project
3. Copy your Project ID
4. Add to environment variables

### 2. Optimize Build

```bash
# Test production build locally
npm run build
npm start

# Check bundle size
npx @next/bundle-analyzer
```

### 3. Environment Variables

Required for production:
```env
NEXT_PUBLIC_REOWN_PROJECT_ID=your-actual-project-id
NODE_ENV=production
```

Optional:
```env
NEXT_PUBLIC_ETHEREUM_RPC=your-ethereum-rpc-url
NEXT_PUBLIC_SEPOLIA_RPC=your-sepolia-rpc-url
```

### 4. Domain Setup

**Custom Domain (Vercel example):**
1. Vercel Dashboard → Project → Settings → Domains
2. Add your domain (e.g., `snapchain.app`)
3. Configure DNS records as shown
4. SSL certificate auto-generated

### 5. Performance Optimization

Add to `next.config.ts`:
```typescript
const nextConfig = {
  compress: true,
  poweredByHeader: false,
  generateEtags: false,
  images: {
    formats: ['image/webp', 'image/avif'],
    minimumCacheTTL: 31536000,
  },
  experimental: {
    optimizeCss: true,
  }
}
```

## 🔍 Monitoring & Analytics

### 1. Vercel Analytics (if using Vercel)

```bash
npm install @vercel/analytics
```

Add to `layout.tsx`:
```tsx
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

### 2. Web3 Analytics

The Reown AppKit already includes analytics. In production with a real Project ID, you'll get:
- Wallet connection metrics
- User engagement data
- Error tracking
- Performance monitoring

## 🛡️ Security Considerations

### Environment Variables
- Never commit `.env` files
- Use platform environment variable systems
- Rotate API keys regularly

### Headers & Security

Add to `next.config.ts`:
```typescript
const nextConfig = {
  headers: async () => [
    {
      source: '/(.*)',
      headers: [
        {
          key: 'X-Frame-Options',
          value: 'DENY'
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff'
        },
        {
          key: 'Referrer-Policy',
          value: 'strict-origin-when-cross-origin'
        }
      ]
    }
  ]
}
```

## 📊 Deployment Comparison

| Platform | Ease | Cost | Performance | Features |
|----------|------|------|-------------|----------|
| **Vercel** | ⭐⭐⭐⭐⭐ | Free tier → $20/mo | ⭐⭐⭐⭐⭐ | Built for Next.js |
| **Netlify** | ⭐⭐⭐⭐⭐ | Free tier → $19/mo | ⭐⭐⭐⭐ | Good static hosting |
| **Railway** | ⭐⭐⭐⭐ | $5/mo + usage | ⭐⭐⭐⭐ | Simple, modern |
| **AWS Amplify** | ⭐⭐⭐ | Pay per use | ⭐⭐⭐⭐⭐ | Enterprise features |
| **Digital Ocean** | ⭐⭐⭐ | $12/mo + usage | ⭐⭐⭐⭐ | Good value |
| **Self-hosted** | ⭐⭐ | VPS cost | ⭐⭐⭐ | Full control |

## 🚀 Recommended Deployment Flow

**For MVP/Testing:**
1. **Vercel** - Deploy in 2 minutes
2. Get real Reown Project ID
3. Add custom domain
4. Monitor with built-in analytics

**For Production:**
1. Start with **Vercel** or **AWS Amplify**
2. Set up proper monitoring
3. Configure CDN and caching
4. Set up CI/CD pipeline
5. Scale as needed

## 🔗 Useful Links

- [Vercel Next.js Guide](https://vercel.com/docs/frameworks/nextjs)
- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [Reown Cloud Dashboard](https://cloud.reown.com)
- [Web3 Domain Services](https://app.ens.domains/)

---

**Ready to deploy?** Choose your platform and follow the guide above. The quickest path is Vercel via Git integration - your app will be live in under 5 minutes! 🚀
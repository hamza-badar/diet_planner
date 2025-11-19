# Deployment Guide 🚀

Deploy your Nutrition Calculator to Vercel or any static hosting platform.

## Vercel Deployment (Recommended - 100% Free)

Vercel is the easiest way to deploy Next.js applications.

### Method 1: Deploy via Vercel Dashboard (Easiest)

1. **Push to GitHub:**

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/nutrition-calculator.git
git push -u origin main
```

2. **Import to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New" → "Project"
   - Import your GitHub repository
   - Click "Deploy"

3. **Done!** 🎉
   - No environment variables needed
   - No configuration required
   - Your app is live!

### Method 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts
# Your app will be deployed!
```

### Vercel Features

✅ **Included in Free Tier:**
- Automatic deployments on git push
- Custom domains
- HTTPS by default
- Edge network (fast worldwide)
- Unlimited bandwidth for personal use
- Preview deployments for branches

## Alternative Hosting Platforms

### Netlify

1. **Build command:** `npm run build`
2. **Publish directory:** `.next`
3. Drag & drop the `.next` folder to Netlify
4. Done!

### Cloudflare Pages

1. Connect your GitHub repo
2. **Build command:** `npm run build`
3. **Output directory:** `.next`
4. Deploy!

### GitHub Pages

Not recommended for Next.js apps (requires static export).

For static export:

1. Update `next.config.mjs`:
```javascript
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
};
```

2. Build:
```bash
npm run build
```

3. Deploy the `out` directory

### AWS S3 + CloudFront

1. Build the app: `npm run build`
2. Upload `.next` to S3
3. Configure CloudFront distribution
4. Set up custom domain (optional)

## Custom Domain Setup

### On Vercel:

1. Go to your project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions
5. Wait for DNS propagation (5-60 minutes)

### DNS Records:

**For root domain (example.com):**
```
Type: A
Name: @
Value: 76.76.21.21 (Vercel's IP)
```

**For subdomain (app.example.com):**
```
Type: CNAME
Name: app
Value: cname.vercel-dns.com
```

## Build Optimization

### Production Build

```bash
npm run build
npm start
```

This creates an optimized production build.

### Build Size

The app is lightweight:
- Initial load: ~100KB (gzipped)
- Total size: ~500KB
- No heavy dependencies
- Fast load times

### Performance Tips

1. **Images:** Already optimized with Next.js Image component
2. **Code Splitting:** Automatic with Next.js
3. **Lazy Loading:** Components load on demand
4. **Caching:** Vercel handles caching automatically

## Environment Variables

**Good news:** This app doesn't need any environment variables!

No API keys, no secrets, no configuration needed.

## Monitoring & Analytics (Optional)

### Vercel Analytics (Free)

1. Go to your project on Vercel
2. Navigate to "Analytics" tab
3. Enable analytics
4. View real-time metrics

### Google Analytics (Optional)

If you want to add analytics:

1. Create a Google Analytics account
2. Add the tracking code to `app/layout.tsx`:

```tsx
<Script
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
  strategy="afterInteractive"
/>
```

## Security

### HTTPS

All major platforms (Vercel, Netlify, Cloudflare) provide automatic HTTPS.

### Headers

Add security headers in `next.config.mjs`:

```javascript
const nextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
        ],
      },
    ];
  },
};
```

## Updating Your Deployment

### Automatic Updates (Vercel)

Every push to your main branch triggers a new deployment:

```bash
git add .
git commit -m "Update feature"
git push
```

### Manual Updates

```bash
# Build locally
npm run build

# Deploy
vercel --prod
```

## Troubleshooting

### Build Fails

**Issue:** Build fails during deployment

**Solutions:**
1. Check Node version (requires 18+)
2. Run `npm install` locally
3. Test build locally: `npm run build`
4. Check build logs for specific errors

### App Not Loading

**Issue:** Deployed app shows blank page

**Solutions:**
1. Check browser console for errors
2. Verify build succeeded
3. Check if accessing correct URL
4. Clear browser cache

### localStorage Not Working

**Issue:** Data not persisting in production

**Solutions:**
1. Check browser privacy settings
2. Ensure not in incognito mode
3. Check if localStorage is enabled
4. Some browsers block localStorage on HTTP (use HTTPS)

## Performance Checklist

Before deploying, ensure:

- [x] Build succeeds locally
- [x] No console errors
- [x] All features tested
- [x] Mobile responsive
- [x] Fast load time
- [x] localStorage working

## Cost Breakdown

### Vercel Free Tier (Hobby)

✅ **Included:**
- 100 GB bandwidth/month
- Unlimited websites
- Automatic HTTPS
- Preview deployments
- Custom domains
- 100 hours serverless function execution

💰 **Cost:** $0/month

Perfect for personal use and small projects!

### Upgrade Only If:

- Need more than 100 GB bandwidth
- Need team collaboration features
- Need advanced analytics

## Best Practices

1. **Version Control:** Always use Git
2. **Testing:** Test locally before pushing
3. **Backups:** Export data regularly (for users)
4. **Updates:** Keep dependencies updated
5. **Monitoring:** Check deployments succeed

## Support & Help

- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
- **Next.js Docs:** [nextjs.org/docs](https://nextjs.org/docs)
- **Issues:** Open an issue on GitHub

---

**Deployment Checklist:**

- [ ] Code pushed to GitHub
- [ ] Connected to Vercel/hosting platform
- [ ] Deployment succeeded
- [ ] App loads correctly
- [ ] localStorage working
- [ ] Import/Export working
- [ ] PDF export working
- [ ] Mobile responsive
- [ ] Custom domain (optional)

Happy deploying! 🚀

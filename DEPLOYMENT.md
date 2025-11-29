# Deployment Guide

This guide covers deploying the GeoRemind app to various hosting platforms.

## Prerequisites

- Git installed
- GitHub account
- Hosting platform account (Vercel, Netlify, etc.)
- Google Maps API key (optional, app works with Nominatim fallback)

## Quick Deploy to Vercel (Recommended)

### Method 1: Via Vercel Dashboard (Easiest)

1. **Push to GitHub** (if not already done):
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your `georemind-app` repository
   - Vercel will auto-detect Vite settings
   - Click "Deploy"

3. **Add Environment Variables** (Optional):
   - Go to Project Settings → Environment Variables
   - Add: `VITE_GOOGLE_MAPS_API_KEY` with your production API key
   - Redeploy the project

4. **Get Your Public URL**:
   - Your app will be live at `https://your-project.vercel.app`
   - Share this URL with anyone!

### Method 2: Via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Follow the prompts
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? georemind-app
# - Directory? ./
# - Override settings? No

# Add environment variables
vercel env add VITE_GOOGLE_MAPS_API_KEY

# Deploy to production
vercel --prod
```

## Deploy to Netlify

### Method 1: Via Netlify Dashboard

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Deploy**:
   - Go to [app.netlify.com](https://app.netlify.com)
   - Drag and drop the `dist` folder
   - Get instant public URL

### Method 2: Via Git Integration

1. **Push to GitHub**

2. **Connect to Netlify**:
   - Go to [app.netlify.com](https://app.netlify.com)
   - Click "New site from Git"
   - Choose GitHub and select your repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

3. **Add Environment Variables**:
   - Go to Site Settings → Environment Variables
   - Add `VITE_GOOGLE_MAPS_API_KEY`
   - Redeploy

## Deploy to GitHub Pages

> **Note:** Not recommended for this app due to API key security concerns. Use Vercel or Netlify instead.

If you still want to use GitHub Pages:

1. **Install gh-pages**:
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**:
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     },
     "homepage": "https://yourusername.github.io/georemind-app"
   }
   ```

3. **Update vite.config.js**:
   ```javascript
   export default defineConfig({
     base: '/georemind-app/',
     // ... rest of config
   })
   ```

4. **Deploy**:
   ```bash
   npm run deploy
   ```

## Environment Variables for Production

### Creating a Production API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new API key (or use existing)
3. **Important:** Restrict the key to your production domain:
   - For Vercel: `https://your-project.vercel.app/*`
   - For Netlify: `https://your-site.netlify.app/*`
   - For custom domain: `https://yourdomain.com/*`

### Adding to Hosting Platform

**Vercel:**
- Dashboard → Project → Settings → Environment Variables
- Add `VITE_GOOGLE_MAPS_API_KEY` = your key
- Apply to: Production, Preview, Development
- Redeploy

**Netlify:**
- Site Settings → Environment Variables
- Add `VITE_GOOGLE_MAPS_API_KEY` = your key
- Redeploy site

## Custom Domain Setup

### Vercel

1. Go to Project Settings → Domains
2. Add your custom domain
3. Configure DNS records:
   - Type: `A` or `CNAME`
   - Follow Vercel's instructions
4. Wait for DNS propagation (up to 48 hours)
5. Update Google Maps API key restrictions

### Netlify

1. Go to Site Settings → Domain Management
2. Add custom domain
3. Configure DNS:
   - Add Netlify's nameservers or CNAME record
4. Update API key restrictions

## Testing Your Deployment

After deployment, verify:

1. ✅ App loads without errors
2. ✅ Location permission prompt appears
3. ✅ Map displays correctly
4. ✅ Search bar works (with Google or Nominatim)
5. ✅ Click on map shows Add Reminder modal
6. ✅ Reverse geocoding shows address
7. ✅ Can create and save reminders
8. ✅ HTTPS is enabled
9. ✅ Works on mobile devices

## Troubleshooting

### Build Fails

**Error:** `Module not found`
- Solution: Run `npm install` locally and commit `package-lock.json`

**Error:** `Build exceeded time limit`
- Solution: Check for infinite loops or large dependencies

### App Loads But Map Doesn't Show

- Check browser console for errors
- Verify Leaflet CSS is loading
- Check network tab for tile loading errors

### Google Maps API Not Working

- Verify environment variable is set correctly
- Check API key restrictions match your domain
- Ensure all required APIs are enabled
- Check browser console for API errors

### "RefererNotAllowedMapError"

- Your domain is not in the API key's allowed referrers
- Add your deployment URL to Google Cloud Console
- Format: `https://your-domain.com/*`

## Monitoring and Analytics

### Vercel Analytics

Enable in Project Settings → Analytics for:
- Page views
- Performance metrics
- User insights

### Google Cloud Console

Monitor API usage:
- Go to APIs & Services → Dashboard
- View requests and costs
- Set up billing alerts

## Continuous Deployment

Both Vercel and Netlify support automatic deployments:

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Update feature"
   git push origin main
   ```

2. **Automatic Deploy**:
   - Platform detects the push
   - Builds and deploys automatically
   - Get notification when complete

## Rollback

If a deployment has issues:

**Vercel:**
- Go to Deployments
- Find previous working deployment
- Click "Promote to Production"

**Netlify:**
- Go to Deploys
- Find previous deploy
- Click "Publish deploy"

## Performance Optimization

For production, consider:

1. **Enable PWA caching** (already configured)
2. **Optimize images** in `/public`
3. **Enable compression** (automatic on Vercel/Netlify)
4. **Use CDN** (automatic on Vercel/Netlify)
5. **Monitor Core Web Vitals**

## Security Checklist

- ✅ `.env` files are gitignored
- ✅ API keys are in environment variables
- ✅ Production API key is restricted to domain
- ✅ HTTPS is enabled
- ✅ No sensitive data in client code

## Support

- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
- **Netlify Docs:** [docs.netlify.com](https://docs.netlify.com)
- **Google Maps Platform:** [developers.google.com/maps](https://developers.google.com/maps)

## Summary

**Fastest Path to Public URL:**
1. Push code to GitHub
2. Import to Vercel
3. Add API key as environment variable
4. Share your public URL!

Your app will be live at a URL like:
- `https://georemind-app.vercel.app`
- `https://georemind.netlify.app`
- Or your custom domain

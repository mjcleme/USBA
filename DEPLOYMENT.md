# USBA Website Deployment Guide

## Quick Start Deployment to Vercel

### Prerequisites
- GitHub, GitLab, or Bitbucket account
- Vercel account (free at vercel.com)
- Access to DNS settings for usba.cc domain

## Step 1: Upload Code to Git Repository

### Using GitHub (Recommended)

1. Create a new repository on GitHub
2. In your terminal, navigate to the USBA-Website folder:
```bash
cd /Users/markclement/Downloads/USBA-Website
```

3. Initialize git and push:
```bash
git init
git add .
git commit -m "Initial commit - USBA website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/usba-website.git
git push -u origin main
```

## Step 2: Deploy to Vercel

### Option A: Automatic Deployment (Recommended)

1. Go to [vercel.com](https://vercel.com) and sign in/sign up

2. Click "Add New" → "Project"

3. Import your Git repository:
   - Select your GitHub account
   - Find "usba-website" repository
   - Click "Import"

4. Configure your project:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: ./
   - **Build Command**: `next build` (default)
   - **Output Directory**: `out` (default)
   - Leave other settings as default

5. Click "Deploy"

6. Wait 2-3 minutes for deployment to complete

7. Your site is now live at: `https://your-project-name.vercel.app`

### Option B: Vercel CLI Deployment

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Navigate to project folder:
```bash
cd /Users/markclement/Downloads/USBA-Website
```

3. Deploy:
```bash
vercel
```

4. Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? **Select your account**
   - Link to existing project? **N**
   - What's your project's name? **usba-website**
   - In which directory is your code located? **./**
   - Want to override settings? **N**

5. Your site is deployed! Note the production URL

## Step 3: Configure Custom Domain (usba.cc)

### In Vercel Dashboard

1. Go to your project in Vercel

2. Click "Settings" → "Domains"

3. Add your custom domain:
   - Enter: `usba.cc`
   - Click "Add"

4. Also add www subdomain:
   - Enter: `www.usba.cc`
   - Click "Add"

### Configure DNS Records

Vercel will show you the DNS configuration needed. You have two options:

#### Option A: Using Vercel Nameservers (Easiest)

1. Vercel provides nameservers like:
   - `ns1.vercel-dns.com`
   - `ns2.vercel-dns.com`

2. Go to your domain registrar (where you purchased usba.cc)

3. Update nameservers to Vercel's nameservers

4. Wait for DNS propagation (up to 48 hours, usually faster)

#### Option B: Using A and CNAME Records

1. Go to your DNS provider for usba.cc

2. Add these records:

**For root domain (usba.cc):**
```
Type: A
Name: @ (or leave blank)
Value: 76.76.21.21
TTL: 3600 (or default)
```

**For www subdomain:**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 3600 (or default)
```

3. Save changes

4. Wait for DNS propagation (15 minutes to 48 hours)

### Verify Domain

1. Return to Vercel → Settings → Domains

2. Once DNS has propagated, you'll see green checkmarks

3. Your site is now live at `https://usba.cc`!

## Step 4: Configure SSL Certificate

Vercel automatically provisions SSL certificates via Let's Encrypt. This happens automatically once your domain is configured. You'll see:

- ✅ HTTPS enabled
- ✅ Automatic certificate renewal
- ✅ HTTP → HTTPS redirect

No additional configuration needed!

## Step 5: Set Up Automatic Deployments

With Git connected to Vercel:

1. **Every push to main branch** → Automatic production deployment
2. **Every pull request** → Preview deployment with unique URL
3. **Every commit** → Automatic build and deploy

### To Update Your Website:

```bash
# Make your changes
git add .
git commit -m "Description of changes"
git push
```

Vercel will automatically deploy your changes within 2-3 minutes!

## Monitoring and Analytics

### Enable Vercel Analytics (Recommended)

1. Go to your project in Vercel
2. Click "Analytics" tab
3. Click "Enable"
4. Get insights on:
   - Page views
   - Unique visitors
   - Top pages
   - Performance metrics

### Speed Insights

1. Go to "Speed Insights" tab
2. Click "Enable"
3. Monitor:
   - Core Web Vitals
   - Performance scores
   - User experience metrics

## Environment Variables (If Needed Later)

If you add features requiring environment variables (like contact form backend, CMS integration, etc.):

1. Go to Settings → Environment Variables
2. Add variables for:
   - Production
   - Preview
   - Development
3. Redeploy for changes to take effect

## Troubleshooting

### Issue: "Build Failed"
- Check build logs in Vercel dashboard
- Ensure `package.json` has correct dependencies
- Try building locally: `npm run build`

### Issue: "Domain Not Propagating"
- DNS can take up to 48 hours
- Check DNS propagation: https://dnschecker.org
- Verify DNS records are correct in your registrar

### Issue: "404 on Subpages"
- This shouldn't happen with Next.js static export
- Check `next.config.js` has `output: 'export'`
- Verify all pages have `page.tsx` files

### Issue: "Site Loads Slowly"
- Check Vercel Speed Insights
- Optimize images (use Next.js Image component)
- Enable caching headers

## Production Checklist

Before going live, verify:

- [ ] All pages load correctly
- [ ] Navigation works on all pages
- [ ] Mobile responsiveness tested
- [ ] Contact form works (or disabled if not backend)
- [ ] All links are functional
- [ ] HTTPS is active
- [ ] Domain redirects work (www → non-www or vice versa)
- [ ] Analytics enabled
- [ ] Social media links updated
- [ ] Email addresses are correct

## Updating Content

### To update event information:
1. Edit `src/app/events/page.tsx`
2. Commit and push changes
3. Vercel auto-deploys in ~2 minutes

### To add new resources:
1. Edit `src/app/resources/page.tsx`
2. Add new section with content
3. Commit and push

### To update training topics:
1. Edit `src/app/training/page.tsx`
2. Update priority topics array
3. Commit and push

## Cost

- Vercel Hobby Plan: **FREE**
  - Unlimited deployments
  - Automatic HTTPS
  - 100GB bandwidth/month
  - Perfect for this website

- Vercel Pro Plan: **$20/month** (if you need more)
  - More bandwidth
  - Team collaboration
  - Advanced analytics

For the USBA website, the free Hobby plan should be sufficient.

## Support

If you encounter issues:

1. Check Vercel documentation: https://vercel.com/docs
2. Vercel support: https://vercel.com/support
3. Community: https://github.com/vercel/next.js/discussions

## Backup Strategy

1. **Git repository** serves as your backup
2. Consider enabling GitHub/GitLab backups
3. Export content periodically if dynamic content is added later

## Future Enhancements

Consider adding:
- [ ] Contact form backend (Vercel Functions or FormSpree)
- [ ] Newsletter signup integration
- [ ] Event registration system
- [ ] Member login portal
- [ ] Blog/news section
- [ ] Document download system
- [ ] Calendar integration

---

**Your website is now deployed and accessible at https://usba.cc! 🎉**

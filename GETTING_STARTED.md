# Getting Started with Your New USBA Website

## What You Have

I've created a complete, modern website for the Utah School Boards Association based on the 2026 Needs Assessment data. The site is ready to deploy to https://usba.cc via Vercel.

## ⚠️ IMPORTANT: Add Your Logo First

**Before running the website, you need to add your USBA logo:**

1. Copy your logo file to: `/Users/markclement/Downloads/USBA-Website/public/`
2. Rename it to exactly: `usba-logo.png`

See **`ADD_LOGO_INSTRUCTIONS.md`** for detailed instructions.

The website code is already configured to use your logo in:
- Header (top navigation)
- Footer (bottom section)

Both locations automatically resize and optimize the logo for all devices.

## Website Structure

### 7 Main Pages

1. **Home** (`/`)
   - Hero section with call-to-action buttons
   - Quick statistics
   - Featured services (Master Boards, Policy Manual, Legislative)
   - Upcoming events preview
   - CTA section

2. **Events** (`/events`)
   - All 8 major USBA events with ratings
   - Event descriptions and highlights
   - Registration buttons
   - Calendar update notice

3. **Resources** (`/resources`)
   - Master Boards Certification (Rated 9.1/10)
   - Policy Reference Manual (Rated 9.4/10)
   - Superintendent & BA Search Services
   - Evaluation Templates
   - Additional resources section

4. **Training** (`/training`)
   - Training topics prioritized by member demand
   - New Board Member Institute
   - Mentorship Program
   - Custom board training options

5. **Legislative** (`/legislative`)
   - JLC (Joint Legislative Committee) information
   - Day on the Hill details
   - Legislative priorities
   - How to get involved
   - Legislative resources

6. **About** (`/about`)
   - Mission and vision
   - What USBA does
   - By the numbers
   - Member feedback from 2026 assessment
   - Governance structure
   - Partner organizations

7. **Contact** (`/contact`)
   - Contact form
   - Contact information
   - Office hours
   - Quick links
   - Social media
   - FAQs

### Components

- **Header** - Responsive navigation with mobile menu
- **Footer** - Quick links, services, and contact info

## Technology Used

- **Next.js 14** - Modern React framework
- **TypeScript** - Type-safe code
- **Tailwind CSS** - Responsive, mobile-first design
- **Static Site Generation** - Fast, SEO-friendly
- **Vercel-optimized** - Ready for deployment

## Design Features

✅ **Mobile-First** - Works perfectly on phones, tablets, and desktop
✅ **Fast Loading** - Static generation for optimal performance
✅ **SEO-Friendly** - Proper meta tags and semantic HTML
✅ **Accessible** - Following web accessibility standards
✅ **Professional Design** - Clean, modern Utah education aesthetic
✅ **USBA Brand Colors** - Blue (#003f87), Light Blue (#4a90e2), Gold (#fdb913)

## Data-Driven Content

The website incorporates actual data from the 2026 USBA Needs Assessment:

- Event ratings (Annual Conference: 9.1/10, Leadership Academy: 9.5/10, etc.)
- Training priorities ranked by demand (Legal Issues: 59%, Truth in Taxation: 57%, etc.)
- Service ratings (Policy Manual: 9.4/10, Master Boards: 9.1/10, etc.)
- Member feedback (what's working, what needs improvement)
- Priority topics based on member needs

## Next Steps

### Step 1: Review the Website

```bash
cd /Users/markclement/Downloads/USBA-Website
npm install
npm run dev
```

Then open http://localhost:3000 in your browser

### Step 2: Make Any Customizations

Edit these files if you want to customize content:
- `src/app/page.tsx` - Homepage content
- `src/app/events/page.tsx` - Event listings
- `src/app/resources/page.tsx` - Resource descriptions
- `src/components/Header.tsx` - Navigation menu
- `src/components/Footer.tsx` - Footer content

### Step 3: Deploy to Vercel

Follow the detailed instructions in `DEPLOYMENT.md`

**Quick version:**
1. Push code to GitHub
2. Connect GitHub to Vercel
3. Configure usba.cc domain
4. Your site is live!

### Step 4: Future Updates

Once deployed, updating is simple:
```bash
# Make changes to any files
git add .
git commit -m "Update event calendar"
git push
# Vercel automatically deploys in 2-3 minutes!
```

## What Makes This Website Better

Based on the Needs Assessment feedback, this website addresses:

### Fixed Issues
✅ **"Calendar is hard to find"** → Clear Events page in main nav
✅ **"Website is outdated"** → Modern, professional design
✅ **"Resources are difficult to access"** → Dedicated Resources page with jump links
✅ **"Need Zoom links in calendar"** → Event pages have registration/link buttons
✅ **"Legislative info is hard to find"** → Dedicated Legislative page
✅ **"Mobile website doesn't work well"** → Fully responsive mobile-first design

### Added Features
✅ **Event Ratings** → Shows member satisfaction scores
✅ **Training Priorities** → Based on actual demand percentages
✅ **Service Highlights** → Showcases top-rated programs
✅ **Quick Stats** → Impressive numbers on homepage
✅ **Clear Navigation** → Easy to find everything
✅ **Contact Form** → Easy way for members to reach out

## File Locations

```
USBA-Website/
├── README.md                    ← Start here
├── DEPLOYMENT.md               ← How to deploy
├── GETTING_STARTED.md          ← This file
├── package.json                ← Dependencies
├── next.config.js              ← Next.js config
├── tailwind.config.ts          ← Design colors
├── tsconfig.json               ← TypeScript config
├── .gitignore                  ← Git ignore file
└── src/
    ├── app/
    │   ├── globals.css         ← Global styles
    │   ├── layout.tsx          ← Main layout
    │   ├── page.tsx            ← Homepage
    │   ├── about/
    │   │   └── page.tsx        ← About page
    │   ├── contact/
    │   │   └── page.tsx        ← Contact page
    │   ├── events/
    │   │   └── page.tsx        ← Events page
    │   ├── legislative/
    │   │   └── page.tsx        ← Legislative page
    │   ├── resources/
    │   │   └── page.tsx        ← Resources page
    │   └── training/
    │       └── page.tsx        ← Training page
    └── components/
        ├── Header.tsx          ← Navigation
        └── Footer.tsx          ← Footer
```

## Customization Tips

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  'usba-blue': '#003f87',      // Main blue
  'usba-light-blue': '#4a90e2', // Light blue
  'usba-gold': '#fdb913',       // Gold/yellow
}
```

### Update Contact Info
Edit `src/components/Footer.tsx` and `src/app/contact/page.tsx`

### Add New Pages
1. Create folder in `src/app/`
2. Add `page.tsx` file
3. Update navigation in `src/components/Header.tsx`

### Connect Contact Form
The form currently shows an alert. To make it functional:
1. Use Vercel Functions (serverless)
2. Or integrate with FormSpree, Netlify Forms, etc.
3. Or connect to your email system

## Common Questions

**Q: How much does this cost?**
A: FREE with Vercel's Hobby plan (perfect for this site)

**Q: Can I edit the content later?**
A: Yes! Just edit the page files and push to Git. Vercel auto-deploys.

**Q: Does it work on mobile?**
A: Yes! Fully responsive design tested on all devices.

**Q: Can I add a blog or news section?**
A: Yes! Create `src/app/news/page.tsx` and add to navigation.

**Q: Can members log in?**
A: Not currently, but authentication can be added with Vercel + Auth0 or similar.

**Q: How do I update event dates?**
A: Edit `src/app/events/page.tsx`, update the dates, commit and push.

## Support & Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS Docs**: https://tailwindcss.com/docs
- **Vercel Docs**: https://vercel.com/docs
- **TypeScript Docs**: https://www.typescriptlang.org/docs

## Quick Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Deploy to Vercel
vercel

# Check for errors
npm run lint
```

## Ready to Deploy?

1. Read `DEPLOYMENT.md` for detailed instructions
2. Deploy to Vercel (takes ~10 minutes)
3. Configure usba.cc domain
4. Your site is live!

---

**Need help? The README.md and DEPLOYMENT.md files have detailed instructions!**

🎉 **Your modern USBA website is ready to go!** 🎉

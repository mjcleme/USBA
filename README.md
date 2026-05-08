# USBA Website - Utah School Boards Association

Modern, responsive website for the Utah School Boards Association built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Responsive Design** - Mobile-first design that works on all devices
- **Static Site Generation** - Fast loading times and SEO-friendly
- **Modern Stack** - Built with Next.js 14, TypeScript, and Tailwind CSS
- **Easy Deployment** - Optimized for Vercel deployment
- **Content Based on 2026 Needs Assessment** - Incorporates actual member feedback and priorities

## Pages

- **Home** - Overview of USBA services and upcoming events
- **Events** - Comprehensive event calendar with ratings
- **Resources** - Master Boards, Policy Manual, Evaluation Tools, Search Services
- **Training** - Training opportunities based on member demand
- **Legislative** - Legislative advocacy and resources
- **About** - Organization information and governance
- **Contact** - Contact form and information

## Getting Started

### Prerequisites

- Node.js 18.0 or higher
- npm or yarn

### Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deployment to Vercel

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to link to your Vercel account

### Option 2: Deploy via Git

1. Push your code to GitHub/GitLab/Bitbucket

2. Go to [vercel.com](https://vercel.com)

3. Click "New Project" and import your repository

4. Vercel will automatically detect Next.js and configure settings

5. Click "Deploy"

### Custom Domain (usba.cc)

1. Go to your Vercel project settings

2. Navigate to "Domains"

3. Add your custom domain: `usba.cc`

4. Follow Vercel's instructions to configure DNS:
   - Add an A record pointing to Vercel's IP: `76.76.21.21`
   - Or add a CNAME record pointing to: `cname.vercel-dns.com`

5. Wait for DNS propagation (can take up to 48 hours)

## Project Structure

```
USBA-Website/
├── src/
│   ├── app/
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── events/
│   │   │   └── page.tsx
│   │   ├── legislative/
│   │   │   └── page.tsx
│   │   ├── resources/
│   │   │   └── page.tsx
│   │   ├── training/
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── components/
│       ├── Footer.tsx
│       └── Header.tsx
├── public/
├── next.config.js
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Customization

### Colors

The site uses custom USBA brand colors defined in `tailwind.config.ts`:
- `usba-blue`: #003f87
- `usba-light-blue`: #4a90e2
- `usba-gold`: #fdb913

To change these, edit the `theme.extend.colors` section in `tailwind.config.ts`.

### Content Updates

- **Events**: Edit `src/app/events/page.tsx`
- **Resources**: Edit `src/app/resources/page.tsx`
- **Training Topics**: Edit `src/app/training/page.tsx`
- **Legislative Info**: Edit `src/app/legislative/page.tsx`

### Adding New Pages

1. Create a new folder in `src/app/`
2. Add a `page.tsx` file
3. Export a default React component
4. Add navigation link to `src/components/Header.tsx`

## Key Features Based on Needs Assessment

The website addresses key findings from the 2026 USBA Needs Assessment:

✅ **Improved Website Navigation** - Clear, organized structure
✅ **Updated Event Calendar** - Events with ratings and registration info
✅ **Accessible Resources** - Easy-to-find Master Boards, Policy Manual, etc.
✅ **Legislative Information** - Dedicated page with advocacy resources
✅ **Training Information** - Prioritized based on member demand
✅ **Mobile-Friendly** - Responsive design for all devices

## Technology Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Static Site Generation** - Pre-rendered pages for performance
- **Vercel** - Deployment and hosting platform

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `out` directory.

## License

Copyright © 2026 Utah School Boards Association. All rights reserved.

## Support

For questions or issues with the website:
- Email: info@usba.cc
- Visit: [usba.cc/contact](https://usba.cc/contact)

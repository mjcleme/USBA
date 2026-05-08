# How to Add Your USBA Logo

The website has been updated to use your official USBA logo. Follow these simple steps to add the logo file:

## Step 1: Locate Your Logo File

Find the USBA logo file on your computer. It should be the image showing:
- Graduation cap
- Open book
- "UTAH SCHOOL BOARDS ASSOCIATION" text
- Blue and sage green colors

The file might be named something like:
- `Screenshot 2026-05-08 at 1.27.54 PM.png`
- `USBA-Logo.png`
- `usba-logo.png`

## Step 2: Add Logo to Website

### Option A: Simple Copy/Paste

1. **Navigate to the project folder:**
   ```
   /Users/markclement/Downloads/USBA-Website/public/
   ```

2. **Copy your logo file** into this `public` folder

3. **Rename the file** to exactly: `usba-logo.png`
   - The name must be exactly `usba-logo.png` (all lowercase)

### Option B: Using Terminal

```bash
# Replace the path with your actual logo file location
cp "/path/to/your/logo.png" "/Users/markclement/Downloads/USBA-Website/public/usba-logo.png"
```

## Step 3: Verify the Logo

1. Make sure the file is named **exactly**: `usba-logo.png`
2. The file should be in: `/Users/markclement/Downloads/USBA-Website/public/usba-logo.png`

## Step 4: Test the Website

```bash
cd /Users/markclement/Downloads/USBA-Website
npm run dev
```

Open http://localhost:3000 and you should see:
- Your logo in the header (top left)
- Your logo in the footer (smaller version)

## Logo Specifications

The logo will automatically:
- **Header**: Display at 64x64px on mobile, 80x80px on desktop
- **Footer**: Display at 48x48px with white color treatment
- **Responsive**: Scale properly on all devices
- **Optimized**: Next.js automatically optimizes the image for fast loading

## Recommended Logo File Specs

For best results, your logo should be:
- **Format**: PNG with transparent background (recommended) or JPG
- **Minimum Size**: 200x200 pixels
- **Recommended Size**: 400x400 pixels or larger
- **File Size**: Under 500KB (smaller is better for performance)

## If You Have Different Logo Files

If you have multiple versions (horizontal, vertical, etc.), you can add them all:

```
public/
├── usba-logo.png          ← Main square/vertical logo
├── usba-logo-horizontal.png  ← If you have a horizontal version
└── usba-logo-white.png    ← If you have a white version for dark backgrounds
```

Then update the code to use different versions where appropriate.

## Troubleshooting

### Logo Doesn't Show Up

**Check these:**
1. File is named exactly `usba-logo.png` (lowercase)
2. File is in the `public` folder
3. Restart dev server (`npm run dev`)
4. Clear browser cache (Cmd+Shift+R on Mac)

### Logo Looks Blurry

**Solutions:**
- Use a larger image file (at least 400x400px)
- Use PNG format with transparent background
- Make sure the original logo is high resolution

### Logo Has Wrong Colors

The footer logo is intentionally inverted to white. If this doesn't look right:
- Remove the `brightness-0 invert` classes in `src/components/Footer.tsx`
- Or provide a separate white version as `usba-logo-white.png`

## Current Logo Integration

The logo appears in:
- ✅ **Header** - Next to "Utah School Boards Association" text
- ✅ **Footer** - In the "About" section (white version)

Both locations are fully responsive and work on mobile, tablet, and desktop.

## After Adding the Logo

Once the logo is in place:
1. Test on different screen sizes
2. Make sure it loads quickly
3. Verify it looks good on both light and dark backgrounds
4. You're ready to deploy!

---

**Need help?** Check if the file path is correct:
```bash
ls -la /Users/markclement/Downloads/USBA-Website/public/
```

You should see `usba-logo.png` in the list.

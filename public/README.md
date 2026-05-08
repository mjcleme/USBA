# Public Assets Folder

This folder contains static assets that are served directly by the website.

## Required File

**IMPORTANT:** You need to add your USBA logo file here:

### Logo File Required:
- **Filename**: `usba-logo.png`
- **Location**: This folder (`/public/usba-logo.png`)
- **Recommended size**: 400x400 pixels or larger
- **Format**: PNG with transparent background (preferred)

### How to Add:
1. Copy your USBA logo file to this folder
2. Rename it to exactly: `usba-logo.png`
3. The logo will automatically appear in the header and footer

See **`ADD_LOGO_INSTRUCTIONS.md`** in the root folder for detailed instructions.

## Current Assets

After adding your logo, this folder should contain:
```
public/
├── usba-logo.png          ← Your logo goes here
└── README.md              ← This file
```

## Adding More Assets

You can add other files to this folder:
- Favicon: `favicon.ico`
- Other images: `image-name.png`
- PDFs: `document-name.pdf`
- Etc.

Files in this folder are accessible at the root URL:
- `/usba-logo.png` → `https://usba.cc/usba-logo.png`
- `/favicon.ico` → `https://usba.cc/favicon.ico`

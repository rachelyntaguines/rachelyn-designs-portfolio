# Rachelyn Designs & Co. Portfolio

This is the iPad-friendly portfolio website customized for **Rachelyn Designs & Co.**

Branding included:
- Logo added
- Colors: `#FC8792`, `#F7D7D4`, `#F8EED1`, black typography
- Font: Montserrat
- Style: minimalist, luxury, elegant
- Tagline: Helping you grow your brand and glorify GOD.
- Services: Website Design, Branding Design, Templates Design
- Instagram: @rachelyndesigns.co
- Facebook: Rachelyn Designs & Co.

## One-time setup

### 1. Create a Cloudinary account
Create a free Cloudinary account.

Get these from your Cloudinary dashboard:
- Cloud name
- API key
- API secret

### 2. Create an unsigned upload preset
In Cloudinary:
1. Go to Settings
2. Upload
3. Upload presets
4. Add upload preset
5. Set Signing Mode to `Unsigned`
6. Name it `portfolio_unsigned`
7. Save

### 3. Upload this project to GitHub using iPad
1. Open github.com in Safari
2. Create a new repository
3. Upload all files from this folder

### 4. Deploy on Vercel
1. Open vercel.com
2. Add New Project
3. Import your GitHub repo
4. Add these Environment Variables:

```
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLOUDINARY_UPLOAD_PRESET=portfolio_unsigned
```

5. Deploy

## Uploading portfolio images

After deployment, open:

```
your-site.vercel.app/admin.html
```

Then upload from your iPad Photos or Files app.

## Important note

The admin page is simple and has no password by default. Do not share the admin link publicly unless you add password protection later.

# Quickstart Guide: Portfólio de Autoridade

**Purpose**: Get the portfolio website running locally in 5 minutes.

---

## Prerequisites

- Node.js 18+ (verify: `node -v`)
- npm 9+ (verify: `npm -v`)
- Git (for cloning)
- A code editor (VS Code recommended)

---

## Setup (5 minutes)

### 1. Install Dependencies

```bash
npm install
```

**What it does**: Installs Next.js, React, TailwindCSS, TypeScript, and other dependencies listed in `package.json`.

**Expected output**: 
```
added 500+ packages in 30s
```

### 2. Setup Environment Variables

Create a `.env.local` file in project root:

```bash
cp .env.example .env.local
```

**Or manually create `.env.local` with:**

```env
# Google Analytics Measurement ID
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Microsoft Clarity Project ID
NEXT_PUBLIC_CLARITY_ID=XXXXXXXXXX

# Cal.com Profile URL
NEXT_PUBLIC_CAL_COM_URL=https://cal.com/vitorpaim
```

**How to get these IDs:**
- **GA_ID**: Create Google Analytics 4 property at [analytics.google.com](https://analytics.google.com), get Measurement ID
- **CLARITY_ID**: Create Clarity project at [clarity.microsoft.com](https://clarity.microsoft.com), get Project ID
- **CAL_COM_URL**: Your public cal.com calendar URL

### 3. Run Development Server

```bash
npm run dev
```

**Expected output**:
```
▲ Next.js 14.0.0
- Local:        http://localhost:3000
```

**Open in browser**: http://localhost:3000

---

## Project Structure Overview

```
vitorpaim.io/
├── src/
│   ├── components/        # React components (Hero, Portfolio, Contact, etc.)
│   ├── pages/             # Next.js pages (index.tsx = homepage)
│   ├── data/              # projects.json, social-links.json
│   ├── lib/               # Utilities (analytics, clarity setup)
│   └── styles/            # Global CSS + Tailwind config
├── public/                # Static assets (images, icons)
├── specs/                 # Feature specifications (this folder structure)
├── tests/                 # Jest + React Testing Library tests
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript config (strict: true)
└── next.config.js         # Next.js config
```

---

## Common Tasks

### Add a New Project to Portfolio

1. **Edit `src/data/projects.json`**:

```json
{
  "id": "new-project-slug",
  "title": "Project Title",
  "description": "Short description of the project and its impact.",
  "technologies": ["Python", "RPA"],
  "result": "Reduced time by 70%",
  "imageUrl": "/images/projects/project-name.png",
  "repositoryUrl": "https://github.com/vitorpaim/project-name",
  "year": 2024
}
```

2. **Add project image** to `public/images/projects/project-name.png` (recommended: 400x300px)

3. **Restart dev server** (Ctrl+C, then `npm run dev`)

4. **Verify**: New project appears in http://localhost:3000

### Update Social Links

Edit `src/data/social-links.json`:

```json
{
  "id": "platform-name",
  "platform": "Instagram",
  "url": "https://instagram.com/yourusername",
  "icon": "instagram",
  "label": "Follow on Instagram"
}
```

**Supported platforms**: Instagram, LinkedIn, GitHub, Twitter, YouTube

### Update Contact Information

Edit `src/data/contact-info.ts`:

```typescript
export const CONTACT_INFO = {
  calComUrl: 'https://cal.com/yourusername',
  email: 'your@email.com',
  callToAction: 'Schedule a Call'
} as const;
```

### Modify Design/Styling

Tailwind CSS is configured with custom monocromatic theme (grayscale only).

- **Add component class**: Edit component `.tsx` file, use Tailwind classes
- **Override colors**: Edit `tailwind.config.js` (currently: gray-50 to gray-950 + white/black)
- **Dark mode**: Already default; toggle via system preference

**Example**:
```tsx
// src/components/Hero.tsx
<div className="bg-black text-white min-h-screen flex items-center justify-center">
  <h1 className="text-4xl font-bold">Welcome</h1>
</div>
```

---

## Testing

### Run Tests

```bash
npm run test
```

**Runs**: Jest unit tests + component tests

### Run Accessibility Checks

```bash
npm run test:a11y
```

**Validates**: WCAG 2.1 Level AA compliance

### Run Lighthouse Performance Audit

```bash
npm run build && npm run lighthouse
```

**Checks**: Performance (<2s), Accessibility (WCAG AA), Best Practices, SEO

---

## Build & Deploy

### Build for Production

```bash
npm run build
```

**Creates**: `.next/` folder with optimized production build

**Expected output**:
```
✓ Compiled successfully
✓ Linting and checking validity of types
✓ Creating an optimized production build
✓ Analyzing bundles
```

### Deploy to Vercel (Recommended)

Vercel is the official Next.js deployment platform.

1. **Push to GitHub** (repository must be on GitHub)
2. **Go to [vercel.com](https://vercel.com)** and connect your GitHub repo
3. **Deploy**: Vercel auto-deploys on every push to main branch

**Environment variables**: Add in Vercel dashboard under Settings → Environment Variables

### Deploy to Alternative (GitHub Pages, Netlify, etc.)

Next.js supports static export for hosting on any static host:

```bash
npm run build && npm run export
```

Creates static HTML in `out/` directory.

---

## Debugging

### Check Browser Console

Open DevTools (F12) → Console tab to see errors

### Check Network Tab

Network → check if images, fonts, external scripts load properly

### Check Lighthouse Score

1. Open DevTools → Lighthouse tab
2. Click "Analyze page load"
3. Review Performance, Accessibility, Best Practices scores

### Check Analytics Setup

1. Open [analytics.google.com](https://analytics.google.com)
2. Select your property
3. Real-time → check if traffic is recorded

### Check Clarity Setup

1. Open [clarity.microsoft.com](https://clarity.microsoft.com)
2. Select your project
3. Recent sessions → verify recording

---

## Troubleshooting

### Port 3000 Already in Use

```bash
# Find process using port 3000
lsof -i :3000

# Kill it
kill -9 <PID>

# Or use different port
npm run dev -- -p 3001
```

### Images Not Loading

- Check image path: must match exactly (case-sensitive)
- Image size: recommended max 500KB
- Format: PNG, JPG, WebP supported
- Path pattern: `/images/projects/project-name.png`

### Build Fails with TypeScript Errors

```bash
# Check TypeScript errors
npx tsc --noEmit

# Fix errors in editor (VS Code: Problems tab)
```

### Google Analytics Not Recording

- Check `NEXT_PUBLIC_GA_ID` in `.env.local` (must start with `G-`)
- Verify in Realtime tab of GA4 property
- Check browser console for GA errors

### Clarity Not Recording Sessions

- Check `NEXT_PUBLIC_CLARITY_ID` is correct
- Verify script loaded in Network tab
- Check [clarity.microsoft.com](https://clarity.microsoft.com) dashboard

---

## Next Steps

After setup:

1. **Add your projects**: Update `src/data/projects.json` with real projects
2. **Customize bio**: Edit `src/components/About.tsx`
3. **Update social links**: Modify `src/data/social-links.json`
4. **Verify analytics**: Check GA4 and Clarity dashboards
5. **Test on mobile**: Open on phone/tablet to verify responsive design
6. **Deploy**: Push to GitHub and deploy to Vercel

---

## Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **TypeScript**: https://www.typescriptlang.org/docs
- **Google Analytics**: https://support.google.com/analytics
- **Microsoft Clarity**: https://clarity.microsoft.com/docs
- **Cal.com Docs**: https://cal.com/docs

---

## Support

If you get stuck:

1. Check error message in terminal/console
2. Review this Quickstart section
3. Check the specification in `/specs/001-portfolio-autoridade/spec.md`
4. Check the implementation plan in `/specs/001-portfolio-autoridade/plan.md`

---

**Status**: ✅ Ready to start development

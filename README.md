# Usama Yousaf — Portfolio Website

Personal academic & machine learning engineering portfolio built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**, pre-configured for **Vercel** deployment.

## Adding Your Portrait Photo

Save your portrait image at:

```
public/images/profile.jpg
```

The site automatically displays it in the Hero section, navigation bar, Research Interests card, and Contact section (with a clean `UY` monogram fallback if the file is not yet present).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Deploy to Vercel

### Option 1: GitHub + Vercel Dashboard (Recommended)
1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel automatically detects **Vite** (`npm run build`, output directory `dist`) via `vercel.json`.
4. Click **Deploy**.

### Option 2: Vercel CLI
```bash
npx vercel
```
Follow the prompts to deploy immediately, or run `npx vercel --prod` for production.

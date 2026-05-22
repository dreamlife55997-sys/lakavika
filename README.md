# Lavisha Birthday Website 🎂

A luxurious, cinematic, multi-page birthday website for Lavisha Kumrawat.

## File Structure

```
lavisha-birthday/
├── index.html              ← Intro Loading Screen (Page 1)
├── pages/
│   ├── hero.html           ← Hero Page (Page 2)
│   ├── gallery.html        ← Photo Memory Gallery (Page 3)
│   ├── timeline.html       ← Timeline Page (Page 4)
│   ├── letter.html         ← Letter Page (Page 5)
│   ├── music.html          ← Music Experience (Page 6)
│   └── finale.html         ← Final Surprise (Page 7)
├── css/
│   └── global.css
├── js/
│   └── global.js
├── images/
│   ├── photo1.jpg          ← ADD YOUR PHOTOS HERE
│   ├── photo2.jpg
│   ├── photo3.jpg
│   └── photo4.jpg
├── music/
│   └── co2.mp3             ← ADD YOUR MUSIC FILE HERE
└── vercel.json
```

## Setup

1. **Add Photos**: Place 4 photos named `photo1.jpg` to `photo4.jpg` in the `/images/` folder
2. **Add Music**: Place `co2.mp3` in the `/music/` folder

## Deploy to Vercel

### Option 1 — Vercel CLI
```bash
npm i -g vercel
cd lavisha-birthday
vercel
```

### Option 2 — GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to vercel.com → New Project → Import your repo
3. Framework: **Other** (Static)
4. Root Directory: `lavisha-birthday`
5. Deploy ✨

## Features
- 7 cinematic pages
- Persistent audio across all pages
- Fireworks + confetti on finale page
- Polaroid gallery with tilt effect + modal
- Animated timeline
- Typing letter effect
- Vinyl record music player with visualizer
- Birthday countdown timer
- Cursor sparkle trail
- Easter egg: click "tap here" on the letter page
- Floating hearts, stars, particles throughout
- Fully responsive & mobile optimized

# 3D Scroll Image Animation — Complete Guide

## Overview

Ye project banayega ek scroll-driven 3D image animation:

- User scroll karega → images frame-by-frame change hongi
- Canvas par smooth animation hogi, aspect ratio maintain hoga
- Overlay elements jaise heading, subtext aur CTA button bhi scroll ke sath animate honge
- Responsive, retina-ready, aur fully production-ready setup

## Features

- Scroll-driven frame animation using GSAP + ScrollTrigger
- Responsive canvas + retina display support
- Smooth scrubbed animation
- Pinning parent container during scroll
- Overlay headings, subtexts, buttons animated with scroll progress
- Easy to extend for parallax, sections, progress bars

## Technologies Used

- HTML / CSS / JS
- GSAP 3 + ScrollTrigger
- Canvas API
- Optional: TailwindCSS for styling

## Project Structure

```
project/
│
├─ index.html
├─ src/
│   ├─ main.js
│   └─ style.css
├─ public/
│   ├─ image_1.jpeg
│   ├─ image_2.jpeg
│   └─ ... (total 382 images)
└─ README.md
```

## Step 1: HTML Setup (Canvas Only)

```html
<div class="parent w-full bg-zinc-500 relative">
  <div class="content w-full h-screen sticky top-0">
    <canvas id="frames" class="w-full h-full"></canvas>
  </div>
</div>
```

**Explanation:**

- `.parent` → scrollable container
- `.content` → sticky to keep canvas pinned
- `<canvas>` → render animation

## Step 2: Basic CSS

```css
html, body {
  margin: 0;
  padding: 0;
}

canvas {
  display: block;
  width: 100%;
  height: 100%;
}
```

**Tip:** Ye ensure karta hai ki canvas viewport ko cover kare aur scroll smooth ho.

## Step 3: JS — Preload Images

```javascript
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const canvas = document.getElementById("frames");
const context = canvas?.getContext("2d");

if (!canvas || !context) throw new Error("Canvas not found");

const framers = { currentImage: 0, maxFrames: 382 };
const images = [];

function preloadImages() {
  for (let i = 0; i < framers.maxFrames; i++) {
    const img = new Image();
    img.src = `/image_${i + 1}.jpeg`; // public folder
    img.onload = () => {
      if (i === 0) drawFrame(0); // first frame
    };
    images.push(img);
  }
}
```

**Tip:** Preload all images to prevent flickering.

## Step 4: Draw Canvas Frame

```javascript
function drawFrame(idx) {
  const img = images[idx];
  if (!img) return;

  // Canvas resize
  const dpr = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  context.scale(dpr, dpr);

  // Maintain aspect ratio
  const scale = Math.max(canvas.width / img.width / dpr, canvas.height / img.height / dpr);
  const newWidth = img.width * scale;
  const newHeight = img.height * scale;

  const offsetX = (canvas.width / dpr - newWidth) / 2;
  const offsetY = (canvas.height / dpr - newHeight) / 2;

  context.clearRect(0, 0, canvas.width, canvas.height);
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = "high";

  context.drawImage(img, offsetX, offsetY, newWidth, newHeight);

  framers.currentImage = idx;
}
```

**Tip:** Canvas scales for retina devices, ensures smooth frame rendering.

## Step 5: Scroll-Driven Canvas Animation

```javascript
function startScrollAnimation() {
  ScrollTrigger.create({
    trigger: ".parent",
    start: "top top",
    end: "+=" + framers.maxFrames * 20, // pixels per frame
    scrub: 0.2,
    pin: true,
    onUpdate: (self) => {
      const progress = self.progress; // 0 → 1
      const frameIndex = Math.floor(progress * (framers.maxFrames - 1));
      drawFrame(frameIndex);
    }
  });
}

// Initialize
preloadImages();
```

**Tip:**

- `scrub` = smooth sync scroll with animation
- `pin` = keeps canvas pinned during scroll
- `progress` = 0–1 fraction of scroll progress

## Step 6: Make Canvas Responsive

```javascript
window.addEventListener("resize", () => {
  drawFrame(framers.currentImage);
});
```

**Tip:** Resize event ensures canvas scales properly.

## Step 7: Add Overlay Elements (Optional — After Canvas Works)

```html
<div class="overlay absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
  <h1 class="hero-heading text-white text-6xl font-bold mb-4">Welcome to 3D Scroll</h1>
  <p class="hero-sub text-white text-2xl mb-6">Experience the magic</p>
  <button class="cta-btn bg-blue-600 text-white px-6 py-3 rounded-lg text-xl">Get Started</button>
</div>
```

**CSS:**

```css
.overlay {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  pointer-events: none; /* Canvas interactions unaffected */
}

.cta-btn {
  pointer-events: auto; /* Button clickable */
  cursor: pointer;
  transition: all 0.3s ease;
}

.cta-btn:hover {
  background-color: #2563eb; /* Tailwind blue-700 */
  transform: scale(1.05);
}
```

## Step 8: Sync Overlay Animations with Scroll

```javascript
function animateOverlay(progress) {
  const heading = document.querySelector(".hero-heading");
  const sub = document.querySelector(".hero-sub");
  const cta = document.querySelector(".cta-btn");

  heading.style.opacity = Math.max(1 - progress * 1.5, 0);
  heading.style.transform = `translateY(${-progress * 100}px)`;

  sub.style.opacity = Math.max(1 - progress * 1.5, 0);
  sub.style.transform = `translateY(${-progress * 50}px)`;

  cta.style.opacity = Math.max(1 - progress * 2, 0);
  cta.style.transform = `translateY(${-progress * 30}px) scale(${1 - progress * 0.2})`;
}

// Call inside ScrollTrigger onUpdate:
ScrollTrigger.create({
  trigger: ".parent",
  start: "top top",
  end: "+=" + framers.maxFrames * 20,
  scrub: 0.2,
  pin: true,
  onUpdate: (self) => {
    const progress = self.progress;
    const frameIndex = Math.floor(progress * (framers.maxFrames - 1));
    drawFrame(frameIndex);
    animateOverlay(progress);
  }
});
```

**Tip:** Overlay now perfectly syncs with canvas frames.

## Step 9: Performance Tips

- Optimize images (WebP or compressed JPEG)
- Lazy load large sequences
- Test scroll on mobile devices
- Add loader while images preload

## Step 10: Next Enhancements

- Parallax effects for overlay elements
- Scroll progress bar synced with frames
- Multi-section scroll with transitions

## ✅ Summary

1. Preload images → canvas
2. Draw frame-by-frame maintaining aspect ratio
3. ScrollTrigger → sync scroll progress to frames
4. Overlay elements → animate using progress fraction
5. Pin container → scroll-based animation

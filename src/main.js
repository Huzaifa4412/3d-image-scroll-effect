import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const canvas = document.getElementById("frames");
const context = canvas?.getContext("2d");

if (!canvas || !context) {
  throw new Error("Canvas element not found");
}

const framers = {
  currentImage: 0,
  maxFrames: 382,
};

const images = [];

// Canvas resize function
function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  context.scale(dpr, dpr);
}
window.addEventListener("resize", () => {
  resizeCanvas();
  drawFrame(framers.currentImage);
});

// Draw frame
const drawFrame = (idx) => {
  if (idx < 0 || idx >= framers.maxFrames) return;
  const img = images[idx];
  if (!img) return;

  const scaleX = canvas.width / img.width;
  const scaleY = canvas.height / img.height;
  const scale = Math.max(scaleX, scaleY);

  const newWidth = img.width * scale;
  const newHeight = img.height * scale;

  const offSetX = (canvas.width / (window.devicePixelRatio || 1) - newWidth) / 2;
  const offSetY = (canvas.height / (window.devicePixelRatio || 1) - newHeight) / 2;

  context.clearRect(0, 0, canvas.width, canvas.height);
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = "high";
  context.drawImage(img, offSetX, offSetY, newWidth, newHeight);

  framers.currentImage = idx;
};

// Preload all images
const preloadImages = () => {
  let loaded = 0;

  for (let i = 0; i < framers.maxFrames; i++) {
    const img = new Image();
    img.src = `/image_${i + 1}.jpeg`; // public folder
    img.onload = () => {
      loaded++;
      if (loaded === framers.maxFrames) {
        console.log("All images loaded");
        resizeCanvas();
        drawFrame(0);
        startAnimation();
      }
    };
    images.push(img);
  }
};

preloadImages()

// Start GSAP scroll animation
function startAnimation() {
  const totalScroll = framers.maxFrames * 20; // scroll px per frame

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".parent",
      start: "top top",
      end: "+=" + totalScroll,
      scrub: 0.2,
      pin: true,
      anticipatePin: 1,
    },
  });

  // Canvas frame animation
  tl.to(framers, {
    currentImage: framers.maxFrames - 1,
    ease: "none",
    onUpdate: () => drawFrame(Math.floor(framers.currentImage)),
  });

  // Scroll Down Text Animation
  tl.from(".scroll-down", { opacity: 0, y: 50, duration: 1 }, 0)
    .to(".scroll-down", { opacity: 0, y: -50, duration: 1 }, 0.5);

  // Hero heading animation
  tl.from(".hero-heading", { opacity: 0, y: 100, duration: 1 }, 0.1)
    .to(".hero-heading", { opacity: 0, y: -50, duration: 1 }, 0.6);

  // Hero subtext animation
  tl.from(".hero-sub", { opacity: 0, y: 50, duration: 1 }, 0.2)
    .to(".hero-sub", { opacity: 0, y: -50, duration: 1 }, 0.65);

  // CTA button animation
  tl.from(".cta-btn", { opacity: 0, y: 30, scale: 0.8, duration: 1 }, 0.3)
    .to(".cta-btn", { opacity: 0, y: -30, scale: 0.8, duration: 1 }, 0.7);

  // Scroll Up Text Animation
  tl.from(".scroll-up", { opacity: 0, y: 50, duration: 1 }, 0.3)
    .to(".scroll-up", { opacity: 1, y: 0, duration: 1 }, 0.8);
}

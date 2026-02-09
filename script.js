// Preloader
window.addEventListener('load', () => {
  gsap.to('#preloader', { opacity: 0, duration: 1, onComplete: () => {
    document.getElementById('preloader').style.display = 'none';
  }});
});

// Navbar GSAP animation
gsap.from(".navbar", {
  y: -80,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
});

// Animate each nav item
gsap.from(".nav-links li", {
  y: -20,
  opacity: 0,
  duration: 0.6,
  delay: 0.5,
  stagger: 0.2,
  ease: "power2.out"
});

// Logo animation
gsap.from(".logo", {
  x: -50,
  opacity: 0,
  duration: 1,
  ease: "back.out(1.7)"
});

// AOS Init
AOS.init({ duration: 1000, once: true });

// Typewriter Effect
const typewriterText = [
  "Full-Stack MERN Developer",
  "DSA Problem Solver in C++",
  "Software Developer"
];
let typeIndex = 0, charIndex = 0;
function typeEffect() {
  if (charIndex < typewriterText[typeIndex].length) {
    document.getElementById('typewriter').textContent += typewriterText[typeIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect, 100);
  } else {
    setTimeout(() => {
      document.getElementById('typewriter').textContent = '';
      charIndex = 0;
      typeIndex = (typeIndex + 1) % typewriterText.length;
      typeEffect();
    }, 1000);
  }
}
typeEffect();

// Vanilla Tilt Init
VanillaTilt.init(document.querySelectorAll(".skill-card"), {
  max: 15,
  speed: 400,
  glare: true,
  "max-glare": 0.3,
});

//about 

gsap.from(".about-image img", {
  scrollTrigger: "#about",
  opacity: 0,
  scale: 0.8,
  duration: 1,
  ease: "power3.out"
});

gsap.from(".about-content", {
  scrollTrigger: "#about",
  opacity: 0,
  x: 50,
  duration: 1,
  delay: 0.3
});

gsap.from(".highlight", {
  scrollTrigger: "#about",
  opacity: 0,
  y: 30,
  duration: 0.6,
  stagger: 0.2,
  delay: 0.5
});


// GSAP Animations for Projects
gsap.utils.toArray('.project-card').forEach((card, i) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: "top 80%",
    },
    opacity: 0,
    y: 50,
    duration: 0.8,
    delay: i * 0.2
  });
});

// Button Hover Animations
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    gsap.to(btn, { scale: 1.08, duration: 0.2 });
  });
  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, { scale: 1, duration: 0.2 });
  });
});

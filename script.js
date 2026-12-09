// FUTURISTIC PARTICLE BACKGROUND

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    createParticles();
}

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.6;
        this.speedY = (Math.random() - 0.5) * 0.6;
        this.opacity = Math.random() * 0.6 + 0.2;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width) {
            this.speedX *= -1;
        }

        if (this.y < 0 || this.y > canvas.height) {
            this.speedY *= -1;
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(56, 189, 248, ${this.opacity})`;
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#38bdf8";
        ctx.fill();
        ctx.shadowBlur = 0;
    }
}

function createParticles() {
    particles = [];

    const count = Math.min(
        100,
        Math.floor((canvas.width * canvas.height) / 12000)
    );

    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });

    requestAnimationFrame(animateParticles);
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
animateParticles();


// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".section, .skill-card, .project-card"
);

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});


// NAVIGATION ACTIVE LINK

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});
const typingText = document.getElementById("typing-text");

const words = ["Web Developer", "Frontend Developer", "Creative Coder"];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];

    typingText.textContent = currentWord.substring(0, charIndex);

    if (!deleting && charIndex < currentWord.length) {
        charIndex++;
        setTimeout(typeEffect, 120);
    } else if (deleting && charIndex > 0) {
        charIndex--;
        setTimeout(typeEffect, 60);
    } else {
        deleting = !deleting;

        if (!deleting) {
            wordIndex = (wordIndex + 1) % words.length;
        }

        setTimeout(typeEffect, 800);
    }
}

if (typingText) {
    typeEffect();
}
// HERO STATS COUNT-UP
const counters = document.querySelectorAll(".count");

counters.forEach((counter) => {
  const target = Number(counter.dataset.target);
  let current = 0;

  const timer = setInterval(() => {
    current++;
    counter.textContent = current;
    if (current >= target) {
      clearInterval(timer);
    }
  }, 120);
});
// STAT CARD TILT
const tiltCards = document.querySelectorAll(".stat-card");

tiltCards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = ((x - rect.width / 2) / rect.width) * 30;
    const rotateX = -((y - rect.height / 2) / rect.height) * 30;

    card.style.transform =
      "perspective(500px) rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg) translateY(-6px)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});
// LAPTOP MOUSE TILT
const heroVisual = document.querySelector(".hero-visual");

document.addEventListener("mousemove", (e) => {
  if (!heroVisual) return;

  const moveX = (e.clientX / window.innerWidth - 0.5) * 2;
  const moveY = (e.clientY / window.innerHeight - 0.5) * 2;

  const rotateY = moveX * 8;
  const rotateX = -moveY * 8;

  heroVisual.style.transform =
    "perspective(1000px) rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg)";
});

document.addEventListener("mouseleave", () => {
  if (heroVisual) {
    heroVisual.style.transform = "";
  }
});
// SCROLL PROGRESS BAR
const progressBar = document.querySelector(".scroll-progress");

window.addEventListener("scroll", () => {
  const scrollTop = document.documentElement.scrollTop;
  const pageHeight =
    document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const percent = (scrollTop / pageHeight) * 100;
  progressBar.style.width = percent + "%";
});
// FLOATING PARTICLES
const heroSection = document.querySelector(".hero");

if (heroSection) {
  heroSection.style.overflow = "hidden";

  for (let i = 0; i < 25; i++) {
    const particle = document.createElement("span");
    const size = Math.random() * 5 + 2;

    particle.classList.add("particle");
    particle.style.width = size + "px";
    particle.style.height = size + "px";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration = Math.random() * 8 + 6 + "s";
    particle.style.animationDelay = Math.random() * 6 + "s";

    heroSection.appendChild(particle);
  }
}
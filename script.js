function showSection(id) {
  document
    .querySelectorAll("section")
    .forEach((sec) => sec.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function toggleNight() {
  document.body.classList.toggle("night");
}

function openLetter() {
  document.getElementById("bigLetter").style.display = "block";
}

function closeLetter() {
  document.getElementById("bigLetter").style.display = "none";
}

// Floating Hearts
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤";
  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.bottom = "0px";
  heart.style.fontSize = Math.random() * 20 + 10 + "px";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 5000);
}
setInterval(createHeart, 400);

// Pink Snow
function createSnow() {
  const snow = document.createElement("div");
  snow.classList.add("snow");
  snow.innerHTML = "✦";
  snow.style.left = Math.random() * window.innerWidth + "px";
  snow.style.fontSize = Math.random() * 10 + 8 + "px";
  document.body.appendChild(snow);
  setTimeout(() => snow.remove(), 7000);
}
setInterval(createSnow, 300);

// Heart Explosion
function explodeHearts() {
  for (let i = 0; i < 60; i++) {
    setTimeout(() => {
      const heart = document.createElement("div");
      heart.classList.add("heart");
      heart.innerHTML = "❤";
      heart.style.left =
        window.innerWidth / 2 + (Math.random() * 200 - 100) + "px";
      heart.style.top =
        window.innerHeight / 2 + (Math.random() * 200 - 100) + "px";
      heart.style.fontSize = Math.random() * 25 + 15 + "px";
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 3000);
    }, i * 40);
  }
}

// Countdown for Mila & Mathias — next month anniversary
const nextMonthDate = new Date("April 14, 2026 00:00:00");

function updateCountdown() {
  const now = new Date().getTime();
  const distance = nextMonthDate.getTime() - now;

  if (distance < 0) {
    document.getElementById("countdown").innerHTML =
      "Our next month is here, Mila & Mathias! 💗";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
  );
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("countdown").innerHTML =
    days + "d " + hours + "h " + minutes + "m " + seconds + "s ";
}

setInterval(updateCountdown, 1000);
updateCountdown();

// Fireworks
const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let fireworks = [];

function createFirework() {
  const x = Math.random() * canvas.width;
  const y = (Math.random() * canvas.height) / 2;
  const particles = [];
  for (let i = 0; i < 40; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 3 + 1;
    particles.push({
      x: x,
      y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
    });
  }
  fireworks.push(particles);
}

function drawFireworks() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.globalCompositeOperation = "lighter";
  fireworks.forEach((particles, index) => {
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= 0.02;
      ctx.fillStyle = "rgba(255,105,180," + p.alpha + ")";
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
      ctx.fill();
    });
    fireworks[index] = particles.filter((p) => p.alpha > 0);
    if (fireworks[index].length === 0) {
      fireworks.splice(index, 1);
    }
  });
  requestAnimationFrame(drawFireworks);
}
drawFireworks();

function startFireworks() {
  for (let i = 0; i < 6; i++) {
    setTimeout(createFirework, i * 400);
  }
}

document.getElementById("playButton").addEventListener("click", function () {
  const music = document.getElementById("music");
  music.muted = false;
  music.play();
  this.style.display = "none";
});

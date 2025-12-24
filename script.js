const intro = document.getElementById("intro");
const scene = document.getElementById("scene");
const icon = document.getElementById("snowIcon");

/* LẮC ICON */
setInterval(() => {
  if (!icon.classList.contains("melt")) {
    icon.style.animation = "shake 0.5s ease";
    setTimeout(() => icon.style.animation = "", 500);
  }
}, 2000);

/* VÀO CẢNH */
icon.addEventListener("click", () => {
  icon.classList.add("melt");
  setTimeout(() => {
    intro.style.opacity = "0";
    scene.style.opacity = "1";
    scene.classList.add("active");
    setTimeout(() => intro.style.display = "none", 1500);
    startSnow();
  }, 600);
});

/* TUYẾT RƠI (Responsive) */
const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");
let w, h;
let snowflakes = [];

function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
  
  // Tạo lại tuyết dựa trên kích thước màn hình
  snowflakes = [];
  let count = w < 600 ? 50 : 100; // Ít tuyết hơn trên mobile cho mượt
  for (let i = 0; i < count; i++) {
    snowflakes.push({
      x: Math.random() * w, 
      y: Math.random() * h,
      r: Math.random() * 3 + 1, 
      s: Math.random() + 0.5, 
      o: Math.random()
    });
  }
}
window.addEventListener("resize", resize);
resize();

function startSnow() {
  ctx.clearRect(0, 0, w, h);
  for (let f of snowflakes) {
    ctx.beginPath();
    ctx.fillStyle = `rgba(255, 255, 255, ${f.o})`;
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fill();
    f.y += f.s;
    if (f.y > h) f.y = -5;
  }
  requestAnimationFrame(startSnow);
}

/* MỞ THIỆP */
const smallCard = document.getElementById("small-card-btn");
const cardOverlay = document.getElementById("card-overlay");
const closeCard = document.getElementById("close-card");
const items = document.querySelectorAll(".hidden-item");

smallCard.addEventListener("click", () => {
  cardOverlay.classList.add("show");
  items.forEach((item, i) => {
    setTimeout(() => item.classList.add("reveal"), 400 + i * 400);
  });
});

closeCard.addEventListener("click", () => {
  cardOverlay.classList.remove("show");
  items.forEach(item => item.classList.remove("reveal"));
});
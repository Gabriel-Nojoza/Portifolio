// Atualize somente estes endereços para publicar os links oficiais.
const links = {
  contact: "https://wa.me/5585994049535?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20FORTECH%20e%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es.",
  portfolio: "portfolio.html",
  instagram: "https://instagram.com/fortech"
};

document.querySelectorAll("[data-link]").forEach((element) => {
  const url = links[element.dataset.link];
  if (url) element.href = url;
});

const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll("[data-category]");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;

    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    projectCards.forEach((card) => {
      card.classList.toggle("is-hidden", category !== "all" && card.dataset.category !== category);
    });
  });
});

const canvas = document.querySelector("#neural-network");
const context = canvas.getContext("2d");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let points = [];
let animationFrame;

function resize() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);

  const count = Math.min(100, Math.max(42, Math.floor(window.innerWidth / 14)));
  points = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    vx: (Math.random() - .5) * .17,
    vy: (Math.random() - .5) * .17,
    radius: Math.random() * 1.2 + .35
  }));
}

function draw() {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);

  for (let i = 0; i < points.length; i += 1) {
    const point = points[i];
    if (!reduceMotion) {
      point.x += point.vx;
      point.y += point.vy;
      if (point.x < 0 || point.x > window.innerWidth) point.vx *= -1;
      if (point.y < 0 || point.y > window.innerHeight) point.vy *= -1;
    }

    context.beginPath();
    context.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
    context.fillStyle = "rgba(65, 173, 255, .65)";
    context.shadowBlur = 10;
    context.shadowColor = "#168dff";
    context.fill();
    context.shadowBlur = 0;

    for (let j = i + 1; j < points.length; j += 1) {
      const other = points[j];
      const distance = Math.hypot(point.x - other.x, point.y - other.y);
      if (distance < 125) {
        context.beginPath();
        context.moveTo(point.x, point.y);
        context.lineTo(other.x, other.y);
        context.strokeStyle = `rgba(29, 132, 255, ${(1 - distance / 125) * .18})`;
        context.lineWidth = .6;
        context.stroke();
      }
    }
  }

  if (!reduceMotion) animationFrame = requestAnimationFrame(draw);
}

resize();
draw();

window.addEventListener("resize", () => {
  cancelAnimationFrame(animationFrame);
  resize();
  draw();
});

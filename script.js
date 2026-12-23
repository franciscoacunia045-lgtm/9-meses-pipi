// Copitos suaves para acompañar al pingüino
const snowLayer = document.getElementById("snowLayer");
const totalFlakes = 24;

for (let i = 0; i < totalFlakes; i++) {
  const flake = document.createElement("span");
  flake.className = "flake";
  const size = 4 + Math.random() * 6;
  flake.style.width = `${size}px`;
  flake.style.height = `${size}px`;
  flake.style.left = `${Math.random() * 100}vw`;
  flake.style.opacity = (0.35 + Math.random() * 0.55).toFixed(2);
  flake.style.animationDuration = `${8 + Math.random() * 10}s`;
  flake.style.animationDelay = `${Math.random() * 8}s`;
  snowLayer.appendChild(flake);
}

// Aparición suave al hacer scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Revelar / ocultar tarjetas de recuerdos
const flipCards = document.querySelectorAll(".flip-card");
const revealAllBtn = document.getElementById("revealAllBtn");
const hideAllBtn = document.getElementById("hideAllBtn");

flipCards.forEach((card) => {
  card.addEventListener("click", () => {
    const revealed = card.classList.toggle("is-revealed");
    card.setAttribute("aria-pressed", String(revealed));
  });
});

revealAllBtn?.addEventListener("click", () => {
  flipCards.forEach((card) => {
    card.classList.add("is-revealed");
    card.setAttribute("aria-pressed", "true");
  });
});

hideAllBtn?.addEventListener("click", () => {
  flipCards.forEach((card) => {
    card.classList.remove("is-revealed");
    card.setAttribute("aria-pressed", "false");
  });
});
// The letter text will be added here when you send it.
// Keep the wording inside the backticks so line breaks are preserved.
const LETTER_TEXT = "";

const letterContent = document.getElementById("letterContent");
if (LETTER_TEXT.trim()) {
  letterContent.textContent = LETTER_TEXT;
}

const petalLayer = document.getElementById("petals");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function createPetal() {
  if (reduceMotion || !petalLayer) return;
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.textContent = Math.random() > 0.5 ? "✿" : "♥";
  petal.style.left = `${Math.random() * 100}%`;
  petal.style.setProperty("--drift", `${Math.random() * 160 - 80}px`);
  petal.style.animationDuration = `${8 + Math.random() * 8}s`;
  petal.style.fontSize = `${10 + Math.random() * 9}px`;
  petalLayer.appendChild(petal);
  window.setTimeout(() => petal.remove(), 17000);
}

if (!reduceMotion) {
  for (let i = 0; i < 12; i++) {
    window.setTimeout(createPetal, i * 450);
  }
  window.setInterval(createPetal, 900);
}

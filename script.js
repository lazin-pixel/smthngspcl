// Wait for the page to load
document.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("loader");
  setTimeout(() => {
    if (loader) loader.classList.add("hidden");
    startTypewriter("introText", "I made something small. Not because I had to — but because you deserve more than words in a chat box.", () => {
      revealText("start");
      startHearts();
    });
  }, 2200);
});

// Generic typing function
function startTypewriter(elementId, text, callback) {
  const el = document.getElementById(elementId);
  if (!el) return;
  el.textContent = "";
  let i = 0;
  const speed = 70; // typing speed (slower = more romantic)
  function type() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    } else if (callback) {
      callback();
    }
  }
  type();
}

// Smooth scroll + type reveal for each section
function nextSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth" });

  const paragraphs = el.querySelectorAll("p");
  let index = 0;
  function typeNextParagraph() {
    if (index >= paragraphs.length) return;
    const p = paragraphs[index];
    const fullText = p.textContent;
    p.textContent = "";
    p.classList.add("visible");
    let i = 0;
    const speed = 65;
    (function type() {
      if (i < fullText.length) {
        p.textContent += fullText.charAt(i);
        i++;
        setTimeout(type, speed);
      } else {
        index++;
        setTimeout(typeNextParagraph, 700); // pause between lines
      }
    })();
  }
  typeNextParagraph();
}

// Reveal helper
function revealText(sectionId) {
  const section = document.getElementById(sectionId);
  if (!section) return;
  const paragraphs = section.querySelectorAll("p");
  paragraphs.forEach((p, idx) => {
    setTimeout(() => {
      p.classList.add("visible");
    }, idx * 500);
  });
}

// Floating hearts background
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "floating-heart";
  heart.textContent = "💖";
  heart.style.left = Math.random() * 90 + "vw";
  heart.style.animationDuration = (3 + Math.random() * 4) + "s";
  heart.style.opacity = (0.08 + Math.random() * 0.2).toFixed(2);
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 8000);
}

let heartInterval;
function startHearts() {
  if (heartInterval) return;
  heartInterval = setInterval(createHeart, 700);
}

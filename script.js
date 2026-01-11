const letter = document.getElementById("opening-letter");
const message = document.getElementById("opening-message");
const sections = document.getElementById("sections");
const music = document.getElementById("bg-music");
const restart = document.getElementById("restart");
const hidden = document.getElementById("hidden-container");
const hiddenImg = document.getElementById("hidden-image");

let musicStarted = false;

letter.onclick = () => {
  if (!musicStarted) {
    music.play();
    musicStarted = true;
  }

  message.classList.add("show");
  spawnHearts();

  setTimeout(() => {
    sections.classList.remove("hidden");
  }, 3000);
};

function spawnHearts() {
  setInterval(() => {
    const h = document.createElement("div");
    h.className = "heart";
    h.innerHTML = "♥";
    h.style.left = Math.random() * 100 + "vw";
    h.style.fontSize = Math.random() * 20 + 10 + "px";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 6000);
  }, 300);
}

function openSection(num) {
  sections.classList.add("hidden");
  hidden.classList.remove("hidden");
  hiddenImg.src = `images/hidden${num}.png`;
}

restart.onclick = () => location.reload();

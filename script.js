const stage = document.querySelector(".stage");
const openBtn = document.getElementById("openBtn");
const continueBtn = document.getElementById("continueBtn");
const replayBtn = document.getElementById("replayBtn");
const canopy = document.getElementById("balloonCanopy");
const falling = document.getElementById("fallingHearts");

function makeCanopy() {
  canopy.innerHTML = "";
  const colors = ["#e65d70", "#f3a4a2", "#d9475e", "#f6c0a8", "#c83d55", "#f08b91", "#e9b4a5"];
  // Heart-shaped cluster of balloons, arranged around the tree branches.
  const points = [];
  for (let row = 0; row < 10; row++) {
    for (let col = 0; col < 12; col++) {
      const x = (col - 5.5) / 5.5;
      const y = (row - 4.5) / 4.5;
      const heart = Math.pow(x*x + y*y - 1, 3) - x*x*Math.pow(y,3);
      if (heart <= 0.02 && Math.random() > 0.12) points.push({x:col,y:row});
    }
  }
  points.forEach((p, i) => {
    const b = document.createElement("span");
    b.className = "balloon";
    const size = 11 + Math.random() * 13;
    b.style.setProperty("--s", `${size}px`);
    b.style.setProperty("--x", `${p.x / 12 * 88 + 6}%`);
    b.style.setProperty("--y", `${p.y / 10 * 67 + 5}%`);
    b.style.setProperty("--c", colors[Math.floor(Math.random()*colors.length)]);
    b.style.setProperty("--d", `${0.45 + i * 0.018}s`);
    b.style.setProperty("--line", `${20 + Math.random()*22}px`);
    canopy.appendChild(b);
  });
}
function makeFallingHearts() {
  falling.innerHTML = "";
  for (let i=0; i<18; i++) {
    const h = document.createElement("span");
    h.className = "fall-heart";
    h.textContent = "♥";
    h.style.left = `${Math.random()*100}%`;
    h.style.fontSize = `${9+Math.random()*12}px`;
    h.style.setProperty("--t", `${5+Math.random()*5}s`);
    h.style.setProperty("--delay", `${Math.random()*5}s`);
    falling.appendChild(h);
  }
}
openBtn.addEventListener("click", () => stage.classList.add("show-message"));
continueBtn.addEventListener("click", () => {
  makeCanopy();
  makeFallingHearts();
  stage.classList.remove("show-message");
  stage.classList.add("show-final");
});
replayBtn.addEventListener("click", () => {
  stage.classList.remove("show-final", "show-message");
});

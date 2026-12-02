const stage = document.getElementById("stage");
const openBtn = document.getElementById("openBtn");
const replayBtn = document.getElementById("replayBtn");
const canopy = document.getElementById("balloonCanopy");
const falling = document.getElementById("fallingHearts");
let messageTimer;

function makeCanopy() {
  canopy.innerHTML = "";
  const colors = ["#e65d70","#f3a4a2","#d9475e","#f6c0a8","#c83d55","#f08b91","#e9b4a5","#f1c45e"];
  const points = [];
  // Heart-shaped balloon arrangement.
  for (let row=0; row<17; row++) {
    for (let col=0; col<21; col++) {
      const x=(col-10)/10;
      const y=(row-8)/8;
      const heart=Math.pow(x*x+y*y-1,3)-x*x*Math.pow(y,3);
      if (heart <= 0.015 && Math.random() > 0.09) points.push({x:col,y:row});
    }
  }
  points.forEach((p,i)=>{
    const b=document.createElement("span");
    b.className="balloon";
    const size=12+Math.random()*10;
    b.style.setProperty("--s",`${size}px`);
    b.style.setProperty("--x",`${p.x/21*88+6}%`);
    b.style.setProperty("--y",`${p.y/17*68+5}%`);
    b.style.setProperty("--c",colors[Math.floor(Math.random()*colors.length)]);
    b.style.setProperty("--d",`${1.5+i*0.018}s`);
    b.style.setProperty("--line",`${13+Math.random()*20}px`);
    canopy.appendChild(b);
  });
}
function makeDecorations() {
  falling.innerHTML="";
  for(let i=0;i<22;i++){
    const h=document.createElement("span");
    h.className="fall-heart";
    h.textContent=Math.random()>.35?"♥":"✦";
    h.style.left=`${Math.random()*100}%`;
    h.style.fontSize=`${9+Math.random()*13}px`;
    h.style.setProperty("--t",`${5+Math.random()*5}s`);
    h.style.setProperty("--delay",`${Math.random()*4}s`);
    falling.appendChild(h);
  }
  for(let i=0;i<14;i++){
    const s=document.createElement("span");
    s.className="sparkle";
    s.textContent="✦";
    s.style.left=`${Math.random()*100}%`;
    s.style.top=`${Math.random()*75}%`;
    s.style.setProperty("--delay",`${Math.random()*2}s`);
    falling.appendChild(s);
  }
}
function startSurprise(){
  clearTimeout(messageTimer);
  stage.classList.remove("show-final","show-message");
  // Show the red birthday title card, then grow the tree automatically.
  requestAnimationFrame(()=>stage.classList.add("show-message"));
  messageTimer=setTimeout(()=>{
    makeCanopy();
    makeDecorations();
    stage.classList.remove("show-message");
    stage.classList.add("show-final");
  },3600);
}
function replay(){
  clearTimeout(messageTimer);
  stage.classList.remove("show-final","show-message");
  canopy.innerHTML="";
  falling.innerHTML="";
}
openBtn.addEventListener("click",startSurprise);
replayBtn.addEventListener("click",replay);

// ===========================
// Typing Animation
// ===========================

const typingText = document.querySelector(".typing");

const words = [
    "Student",
    "Front-End Developer",
    "HTML & CSS Designer",
    "Creative Learner",
    "Future Full Stack Developer"
];

let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeEffect() {

    const current = words[wordIndex];

    if (!deleting) {
        typingText.textContent = current.substring(0, letterIndex++);
    } else {
        typingText.textContent = current.substring(0, letterIndex--);
    }

    let speed = deleting ? 60 : 120;

    if (!deleting && letterIndex === current.length + 1) {
        deleting = true;
        speed = 1800;
    }

    if (deleting && letterIndex === 0) {
        deleting = false;
        wordIndex++;
        if (wordIndex === words.length) wordIndex = 0;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// ===========================
// Navbar Scroll Effect
// ===========================

const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        nav.style.background = "rgba(0,0,0,.85)";
        nav.style.backdropFilter = "blur(20px)";
        nav.style.boxShadow = "0 10px 30px rgba(0,0,0,.4)";

    } else {

        nav.style.background = "rgba(255,255,255,.08)";
        nav.style.boxShadow = "none";

    }

});


// ===========================
// Scroll Reveal Animation
// ===========================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll("section,.card,.about-box").forEach(el=>{

    el.classList.add("hidden");

    observer.observe(el);

});


// ===========================
// Back To Top Button
// ===========================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.cssText=`

position:fixed;
right:25px;
bottom:25px;
width:55px;
height:55px;
border:none;
border-radius:50%;
background:#FFD700;
color:#000;
font-size:22px;
font-weight:bold;
cursor:pointer;
display:none;
z-index:999;
box-shadow:0 0 20px gold;
transition:.4s;

`;

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};


// ===========================
// Mouse Glow
// ===========================

const glow=document.createElement("div");

document.body.appendChild(glow);

glow.style.cssText=`

position:fixed;
width:20px;
height:20px;
background:#FFD700;
border-radius:50%;
pointer-events:none;
filter:blur(20px);
z-index:9999;

`;

document.addEventListener("mousemove",e=>{

glow.style.left=e.clientX-10+"px";
glow.style.top=e.clientY-10+"px";

});


// ===========================
// Floating Particles
// ===========================

for(let i=0;i<40;i++){

let particle=document.createElement("span");

particle.style.position="fixed";
particle.style.width="4px";
particle.style.height="4px";
particle.style.borderRadius="50%";
particle.style.background="rgba(255,215,0,.8)";
particle.style.left=Math.random()*100+"vw";
particle.style.top=Math.random()*100+"vh";
particle.style.animation=`float${i} ${5+Math.random()*10}s linear infinite`;

document.body.appendChild(particle);

let style=document.createElement("style");

style.innerHTML=`

@keyframes float${i}{

0%{

transform:translateY(0);

opacity:1;

}

100%{

transform:translateY(-120vh);

opacity:0;

}

}

`;

document.head.appendChild(style);

}


// ===========================
// Active Navigation
// ===========================

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-150;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});


// ===========================
// Card Hover Effect
// ===========================

document.querySelectorAll(".card").forEach(card=>{

card.addEventListener("mousemove",e=>{

const x=e.offsetX/card.clientWidth-.5;

const y=e.offsetY/card.clientHeight-.5;

card.style.transform=

`perspective(1000px)
rotateY(${x*25}deg)
rotateX(${-y*25}deg)
scale(1.04)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="rotateX(0) rotateY(0)";

});

});


// ===========================
// Welcome Message
// ===========================

window.onload=()=>{

setTimeout(()=>{

console.log("Welcome to Binay Singh Airee Portfolio");

},500);

};
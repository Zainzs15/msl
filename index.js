const envelope = document.querySelector(".envelope-container");
const flap = document.querySelector(".envelope-flap");
const letter = document.querySelector(".letter");

const typedTextEl = document.querySelector(".letter-content");
const questionContainer = document.querySelector(".question-container");

const yesBtn = document.querySelector(".btn-yes");
const noBtn = document.querySelector(".btn-no");

const happyMsg = document.querySelector(".result-happy");
const sadMsg = document.querySelector(".result-sad");

const scrollContainer = document.querySelector(".letter-inner-scroll");


/* LETTER TEXT */

const message = ` Happy Birthday, Marium! 🎉

I hope your special day is filled with joy, laughter, and unforgettable moments. 💖

You truly deserve all the happiness in the world for being such a kind and amazing person.

May this year bring you success, good health, and everything your heart wishes for. 🌟

Keep shining and spreading your beautiful positivity wherever you go.

Enjoy every moment of your day to the fullest! 🎂✨

Once again, Happy Birthday and have a fantastic year ahead! 🥳;`


/* TYPEWRITER */

let i = 0;
const chars = message.split("");

function autoScroll(){

scrollContainer.scrollTop = scrollContainer.scrollHeight;

}

function typeNext(){

if(i < chars.length){

const ch = chars[i];

typedTextEl.textContent += ch;

autoScroll();

i++;

let delay = 35 + Math.random()*40;

if(/[.,!?]/.test(ch) || ch === "\n"){
delay += 200;
}

setTimeout(typeNext,delay);

}else{

showQuestion();

}

}


/* SHOW QUESTION */

function showQuestion(){

setTimeout(()=>{
questionContainer.classList.add("visible");
},600);

}


/* ENVELOPE CLICK */

envelope.addEventListener("click",()=>{

flap.classList.add("flap-open");

setTimeout(()=>{

letter.classList.add("letter-visible");

setTimeout(()=>{
typeNext();
},600);

},700);

});


/* YES BUTTON */

yesBtn.addEventListener("click",()=>{

happyMsg.classList.add("visible");
sadMsg.classList.remove("visible");

launchConfetti();

});


/* NO BUTTON */

noBtn.addEventListener("click",()=>{

sadMsg.classList.add("visible");
happyMsg.classList.remove("visible");

});


/* CONFETTI */

function launchConfetti(){

for(let i=0;i<120;i++){

createConfetti();

}

}

function createConfetti(){

const confetti = document.createElement("div");

confetti.style.position="fixed";

confetti.style.width="8px";
confetti.style.height="8px";

confetti.style.background=`hsl(${Math.random()*360},100%,60%)`;

confetti.style.left=(window.innerWidth/2 + (Math.random()*400-200))+"px";

confetti.style.top="-10px";

confetti.style.zIndex="1000";

confetti.style.borderRadius="50%";

confetti.style.pointerEvents="none";

document.body.appendChild(confetti);


const fallDuration = 3000 + Math.random()*2000;

confetti.animate(

[
{transform:"translateY(0px) rotate(0deg)"},
{transform:`translateY(${window.innerHeight}px) rotate(720deg)`}
],

{
duration:fallDuration,
easing:"linear"
}

);

setTimeout(()=>{

confetti.remove();

},fallDuration);

}

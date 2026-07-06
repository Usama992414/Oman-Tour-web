/* ==========================
   PAGE LOADER
========================== */

window.addEventListener("load",function(){

document.getElementById("loader").style.display="none";

});
/* ==========================
   STICKY NAVBAR
========================== */

window.addEventListener("scroll",function(){

const navbar=document.querySelector(".navbar");

if(window.scrollY>80){

navbar.classList.add("scrolled");

}

else{

navbar.classList.remove("scrolled");

}

});
/* ==========================
   REVEAL ANIMATION
========================== */

function reveal(){

var reveals=document.querySelectorAll(".reveal");

for(var i=0;i<reveals.length;i++){

var windowHeight=window.innerHeight;

var elementTop=reveals[i].getBoundingClientRect().top;

if(elementTop<windowHeight-100){

reveals[i].classList.add("active");

}

}

}

window.addEventListener("scroll",reveal);
/*==========================
SCROLL TO TOP
==========================*/

const scrollBtn=document.getElementById("scrollTop");

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

scrollBtn.style.display="block";

}

else{

scrollBtn.style.display="none";

}

});

scrollBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});
/*==========================
BOOKING CALCULATOR
==========================*/

const guestInput=document.getElementById("guestInput");

const guestCount=document.getElementById("guestCount");

const totalPrice=document.getElementById("totalPrice");

const plus=document.getElementById("plusGuest");

const minus=document.getElementById("minusGuest");

if(plus){

let price=120;

function updateBooking(){

guestCount.innerText=guestInput.value;

totalPrice.innerText="$"+guestInput.value*price;

}

plus.onclick=function(){

guestInput.value++;

updateBooking();

}

minus.onclick=function(){

if(guestInput.value>1){

guestInput.value--;

updateBooking();

}

}

updateBooking();

}
/*==========================
PROMO CODE
==========================*/

const promo=document.getElementById("applyPromo");

if(promo){

promo.onclick=function(){

const code=document.getElementById("promoCode").value;

const msg=document.getElementById("promoMessage");

const total=document.getElementById("totalPrice");

let price=parseInt(total.innerText.replace("$",""));

if(code==="SUN20"){

price=Math.round(price*0.8);

total.innerText="$"+price;

msg.style.color="green";

msg.innerText="Promo Code Applied (20% OFF)";

}

else{

msg.style.color="red";

msg.innerText="Invalid Promo Code";

}

}

}
const contactForm=document.querySelector(".contact-form-card form");

if(contactForm){

contactForm.addEventListener("submit",function(e){

e.preventDefault();

const modal=new bootstrap.Modal(

document.getElementById("contactSuccess")

);

modal.show();

});

}
/*==============================
SCROLL TOP BUTTON
==============================*/
/*=========================
PRELOADER
=========================*/

window.addEventListener("load",()=>{

const loader=document.getElementById("preloader");

if(loader){

setTimeout(()=>{

loader.style.opacity="0";

loader.style.visibility="hidden";

},1500);

}

});
/*=========================
THEME
=========================*/

const toggle=document.getElementById("themeToggle");

if(toggle){

toggle.onclick=function(){

document.body.classList.toggle("dark-mode");

}

}
function animate(id,target){

let i=0;

const el=document.getElementById(id);

if(!el) return;

const timer=setInterval(()=>{

i++;

el.innerHTML=i+"+";

if(i>=target){

clearInterval(timer);

}

},20);

}

animate("tourCounter",250);

animate("clientCounter",10000);

animate("reviewCounter",5000);

animate("countryCounter",40);
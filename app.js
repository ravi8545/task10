let h2 = document.querySelector("h2");
let inc = document.querySelector("#inc");
let dec = document.querySelector("#dec");
let sq = document.querySelector("#sq");
let reset = document.querySelector("#reset");
let half = document.querySelector("#half");
let double = document.querySelector("#double");
let random= document.querySelector("#random");


let counter = 0;

inc.addEventListener('click', () => {
    counter++;
    h2.innerText = counter;
})

dec.addEventListener('click', () => {
    counter--;
    h2.innerText = counter;
})

sq.addEventListener('click', () => {
    counter = counter * counter;
    h2.innerText = counter;
})

qu.addEventListener('click', () => {
    counter = counter * counter * counter;
    h2.innerText = counter;
})
reset.addEventListener('click', () => {
    counter = 0;
    h2.innerText = counter;
})

half.addEventListener('click', () => {
    counter = counter / 2;
    h2.innerText = counter;
})
double.addEventListener('click', () => {
    h2.innerText =2* counter;
})
random.addEventListener('click', ()=>{
    let rand=Math.floor(Math.random()*counter)+1;
    h2.innerText=rand;
})

/* ======================================
   MENU HAMBURGER
====================================== */

const menuBtn = document.querySelector("#menu-btn");
const navbar = document.querySelector("nav");

menuBtn.onclick = () => {
    navbar.classList.toggle("active");
}

/* ======================================
   CLOSE MENU SAAT LINK DIKLIK
====================================== */

document.querySelectorAll("nav a").forEach(link => {

    link.onclick = () => {

        navbar.classList.remove("active");

    }

});

/* ======================================
   ACTIVE NAVBAR SAAT SCROLL
====================================== */

let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {

    sections.forEach(sec => {

        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute("id");

        if(top >= offset && top < offset + height){

            navLinks.forEach(link => {
                link.classList.remove("active");
            });

            document.querySelector('header nav a[href*=' + id + ']')
            .classList.add("active");

        }

    });

    navbar.classList.remove("active");

}

/* ======================================
   TYPING EFFECT
====================================== */

const typing = document.querySelector(".typing");

const words = [

    "Web Developer",
    "UI/UX Enthusiast",
    "System Analyst",
    "ERP Enthusiast",
    "Information Systems Student"

];

let wordIndex = 0;
let letterIndex = 0;
let currentWord = "";
let currentLetters = "";

function type(){

    if(wordIndex == words.length){

        wordIndex = 0;

    }

    currentWord = words[wordIndex];

    currentLetters = currentWord.slice(0, ++letterIndex);

    typing.textContent = currentLetters;

    if(currentLetters.length == currentWord.length){

        setTimeout(deleteText,1500);

    }else{

        setTimeout(type,120);

    }

}

function deleteText(){

    currentLetters = currentWord.slice(0,--letterIndex);

    typing.textContent = currentLetters;

    if(letterIndex == 0){

        wordIndex++;

        setTimeout(type,300);

    }else{

        setTimeout(deleteText,60);

    }

}

type();

/* ======================================
   SCROLL REVEAL ANIMATION
====================================== */

const reveals = document.querySelectorAll(

".home-content, .home-img, .about-img, .about-content, .skill-box, .portfolio-box, .contact form"

);

function revealOnScroll(){

    reveals.forEach(item => {

        const windowHeight = window.innerHeight;

        const revealTop = item.getBoundingClientRect().top;

        const revealPoint = 120;

        if(revealTop < windowHeight - revealPoint){

            item.style.opacity = "1";
            item.style.transform = "translateY(0px)";
            item.style.transition = ".8s ease";

        }

    });

}

reveals.forEach(item => {

    item.style.opacity = "0";
    item.style.transform = "translateY(60px)";

});

window.addEventListener("scroll",revealOnScroll);

revealOnScroll();

/* ======================================
   SMOOTH SCROLL
====================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

/* ======================================
   BUTTON ANIMATION
====================================== */

const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform="scale(1.05)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform="scale(1)";

    });

});

/* ======================================
   PORTFOLIO CARD EFFECT
====================================== */

const cards = document.querySelectorAll(".portfolio-box");

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-10px)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0px)";

    });

});

/* ======================================
   HEADER SHADOW SAAT SCROLL
====================================== */

const header = document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 50){

        header.style.boxShadow =
        "0 10px 30px rgba(248,175,200,.3)";

    }else{

        header.style.boxShadow =
        "0 5px 20px rgba(248,175,200,.2)";

    }

});

/* ======================================
   COPYRIGHT YEAR OTOMATIS
====================================== */

const year = new Date().getFullYear();

const footerText = document.querySelector(".footer-text p");

if(footerText){

    footerText.innerHTML =
    `© ${year} Qovivah Nur Fadilah | Website Portfolio`;

}
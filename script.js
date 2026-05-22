/* ===================================== */
/* SCROLL SUAVE */
/* ===================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener('click', function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if(target){

            target.scrollIntoView({
                behavior: 'smooth'
            });

        }

    });

});

/* ===================================== */
/* HEADER TRANSPARENTE */
/* ===================================== */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.style.background = "rgba(0,0,0,0.85)";
        header.style.boxShadow = "0 0 20px rgba(0,0,0,0.8)";

    }else{

        header.style.background = "rgba(0,0,0,0.4)";
        header.style.boxShadow = "none";

    }

});

/* ===================================== */
/* ANIMAÇÃO AO ROLAR */
/* ===================================== */

const sections = document.querySelectorAll("section");

const revealSection = () => {

    const triggerBottom = window.innerHeight * 0.85;

    sections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top;

        if(sectionTop < triggerBottom){

            section.classList.add("show");

        }

    });

};

window.addEventListener("scroll", revealSection);

revealSection();

/* ===================================== */
/* PARALLAX HERO */
/* ===================================== */

const hero = document.querySelector("#hero");

window.addEventListener("scroll", () => {

    let offset = window.scrollY;

    hero.style.backgroundPositionY = offset * 0.5 + "px";

});

/* ===================================== */
/* BOTÃO CINEMATOGRÁFICO */
/* ===================================== */

const guildButton = document.querySelector(".hero-content button");

guildButton.addEventListener("mouseenter", () => {

    guildButton.style.boxShadow =
        "0 0 25px rgba(255,0,0,0.8)";

});

guildButton.addEventListener("mouseleave", () => {

    guildButton.style.boxShadow =
        "0 0 0 rgba(255,0,0,0)";

});

/* ===================================== */
/* TEXTO DIGITANDO */
/* ===================================== */

const text = "GUERREIROS DO APOCALIPSE";

let index = 0;

function typeEffect(){

    const title = document.querySelector(".hero-content h2");

    if(index < text.length){

        title.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeEffect, 100);

    }

}

document.querySelector(".hero-content h2").innerHTML = "";

typeEffect();
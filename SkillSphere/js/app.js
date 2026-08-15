"use strict";

/*=========================================
SkillSphere
Landing Page
=========================================*/

document.addEventListener("DOMContentLoaded", () => {

    //----------------------------------
    // Navbar Scroll Effect
    //----------------------------------

    const header = $(".header");

    window.addEventListener("scroll", () => {

        header.classList.toggle(

            "scrolled",

            window.scrollY > 40

        );

    });

    //----------------------------------
    // Mobile Navigation
    //----------------------------------

    const menuToggle =
        document.getElementById("menuToggle");

    const navMenu =
        document.getElementById("navMenu");

        const navButtons =
    document.querySelector(".nav-buttons");


    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("active");

    navButtons.classList.toggle("active");

    const isOpen =
        navMenu.classList.contains("active");

    menuToggle.setAttribute(
        "aria-expanded",
        isOpen
    );

});


        // Close menu after clicking a link

        navMenu.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

        navButtons.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});

    }


    //----------------------------------
    // Counter Animation
    //----------------------------------

    const counters = document.querySelectorAll(".hero-stats h2");

    const speed = 40;

    const animateCounter = (counter) => {

        const target = Number(

            counter.innerText.replace("+","")

        );

        let count = 0;

        const update = () => {

            count += Math.ceil(target/speed);

            if(count < target){

                counter.innerText = count + "+";

                requestAnimationFrame(update);

            }

            else{

                counter.innerText = target + "+";

            }

        };

        update();

    };

    counters.forEach(animateCounter);

    //----------------------------------
// Scroll Reveal for Timeline Cards
//----------------------------------

const stepCards = document.querySelectorAll(".step-card");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("fade-up");

        }

    });

}, {

    threshold:0.2

});

stepCards.forEach(card => observer.observe(card));

//----------------------------------
// Skill Cards Scroll Animation
//----------------------------------

const skillCards = document.querySelectorAll(".skill-box");

const skillObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("fade-up");

        }

    });

},{
    threshold:0.15
});

skillCards.forEach(card => skillObserver.observe(card));


//----------------------------------
// Statistics Counter
//----------------------------------

const stats = document.querySelectorAll(".counter");

const statsObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const counter = entry.target;

            const target = +counter.dataset.target;

            let current = 0;

            const increment = Math.ceil(target / 80);

            const update = ()=>{

                current += increment;

                if(current < target){

                    counter.innerText = current;

                    requestAnimationFrame(update);

                }

                else{

                    counter.innerText = target + "+";

                }

            };

            update();

            statsObserver.unobserve(counter);

        }

    });

});

stats.forEach(stat=>statsObserver.observe(stat));

});
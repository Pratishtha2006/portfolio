/* ================= TYPING EFFECT ================= */

const texts = [
    "Java Developer",
    "Problem Solver",
    "Web Developer",
    "ML Enthusiast"
];

const typingElement =
    document.getElementById("typing");

let textIndex = 0;
let charIndex = 0;
let deleting = false;


function typingEffect(){

    const currentText =
        texts[textIndex];


    if(!deleting){

        typingElement.textContent =
            currentText.substring(
                0,
                charIndex + 1
            );

        charIndex++;


        if(charIndex === currentText.length){

            deleting = true;

            setTimeout(
                typingEffect,
                1500
            );

            return;

        }

    }

    else{

        typingElement.textContent =
            currentText.substring(
                0,
                charIndex - 1
            );

        charIndex--;


        if(charIndex === 0){

            deleting = false;

            textIndex++;

            if(textIndex === texts.length){

                textIndex = 0;

            }

        }

    }


    setTimeout(
        typingEffect,
        deleting ? 50 : 100
    );

}


typingEffect();



/* ================= NAVBAR SCROLL ================= */

const header =
    document.querySelector(".header");


window.addEventListener(
    "scroll",
    () => {

        if(window.scrollY > 50){

            header.classList.add("scrolled");

        }

        else{

            header.classList.remove("scrolled");

        }

    }
);



/* ================= MOBILE MENU ================= */

const menuBtn =
    document.getElementById("menuBtn");

const navbar =
    document.getElementById("navbar");


menuBtn.addEventListener(
    "click",
    () => {

        navbar.classList.toggle("open");


        const icon =
            menuBtn.querySelector("i");


        if(navbar.classList.contains("open")){

            icon.classList.remove("fa-bars");

            icon.classList.add("fa-xmark");

        }

        else{

            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        }

    }
);



/* ================= CLOSE MOBILE MENU ================= */

document.querySelectorAll(".nav-link")
.forEach(link => {

    link.addEventListener(
        "click",
        () => {

            navbar.classList.remove("open");


            const icon =
                menuBtn.querySelector("i");


            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        }
    );

});



/* ================= ACTIVE NAVBAR ================= */

const sections =
    document.querySelectorAll(
        "section[id]"
    );


const navLinks =
    document.querySelectorAll(
        ".nav-link"
    );


window.addEventListener(
    "scroll",
    () => {

        let current = "";


        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 180;

            const sectionHeight =
                section.offsetHeight;


            if(
                window.scrollY >= sectionTop &&
                window.scrollY <
                sectionTop + sectionHeight
            ){

                current =
                    section.getAttribute("id");

            }

        });


        navLinks.forEach(link => {

            link.classList.remove("active");


            if(
                link.getAttribute("href") ===
                "#" + current
            ){

                link.classList.add("active");

            }

        });

    }
);



/* ================= SCROLL REVEAL ================= */

const revealElements =
    document.querySelectorAll(".reveal");


const observer =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if(entry.isIntersecting){

                    entry.target.classList.add("show");

                    observer.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold:0.12
        }

    );


revealElements.forEach(element => {

    observer.observe(element);

});



/* ================= PROJECT TILT ================= */

const projectCards =
    document.querySelectorAll(
        ".project-card"
    );


projectCards.forEach(card => {


    card.addEventListener(
        "mousemove",
        event => {


            if(window.innerWidth < 800){

                return;

            }


            const rect =
                card.getBoundingClientRect();


            const x =
                event.clientX - rect.left;


            const y =
                event.clientY - rect.top;


            const rotateX =
                (y - rect.height / 2) / 20;


            const rotateY =
                (rect.width / 2 - x) / 20;


            card.style.transform =
                `perspective(1000px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-8px)`;

        }
    );


    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform =
                "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";

        }
    );

});



/* ================= BACK TO TOP ================= */

const topBtn =
    document.getElementById("topBtn");


window.addEventListener(
    "scroll",
    () => {

        if(window.scrollY > 500){

            topBtn.classList.add("show");

        }

        else{

            topBtn.classList.remove("show");

        }

    }
);


topBtn.addEventListener(
    "click",
    () => {

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    }
);
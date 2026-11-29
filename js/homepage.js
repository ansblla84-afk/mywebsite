
// ==========================
// GET ELEMENTS
// ==========================

const parallax = document.getElementById("parallax");
const background = document.getElementById("background");

const treeLeft = document.getElementById("treeLeft");
const treeRight = document.getElementById("treeRight");

const heroText = document.getElementById("heroText");
const scrollIndicator = document.getElementById("scrollIndicator");
const petals = document.getElementById("petals");

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// ==========================
// PARALLAX ANIMATION
// ==========================
const person = document.getElementById("person");
const railing = document.getElementById("railing");
function updateParallax() {

    if (reduceMotion) return;

    const scrollPosition = window.scrollY - parallax.offsetTop;

    const totalScroll =
        parallax.offsetHeight - window.innerHeight;

    // Progress between 0 and 1
    let progress = scrollPosition / totalScroll;

    progress = Math.max(0, Math.min(progress, 1));


    // Background slowly zooms in
    background.style.transform = `
        scale(${1 + progress * 0.25})
    `;


    // Left tree moves towards the left
    treeLeft.style.transform = `
        translateX(${-progress * 110}%)
        scale(${1 + progress * 0.7})
    `;


    // Right tree moves towards the right
    treeRight.style.transform = `
        translateX(${progress * 110}%)
        scale(${1 + progress * 0.7})
    `;

    // Person moves forward

person.style.transform = `
    translateX(-50%)
    scale(${1 + progress * 0.35})
`;


// Railing moves downwards

railing.style.transform = `
    translateY(${progress * 40}%)
    scale(${1 + progress * 0.3})
`; 

    // Text appears after scrolling
    let textProgress = (progress - 0.30) / 0.45;

    textProgress = Math.max(
        0,
        Math.min(textProgress, 1)
    );

    heroText.style.opacity = textProgress;

    heroText.style.transform = `
        translate(
            -50%,
            ${40 - textProgress * 40}px
        )
    `;


    // Scroll indicator disappears
    scrollIndicator.style.opacity =
        Math.max(0, 1 - progress * 4);

    scrollIndicator.style.pointerEvents =
        progress > 0.25 ? "none" : "auto";


    // Petals gradually disappear
    petals.style.opacity = 1 - progress * 0.6;
}


// ==========================
// SCROLL EVENT
// ==========================

let ticking = false;

window.addEventListener("scroll", function () {

    if (!ticking) {

        window.requestAnimationFrame(function () {

            updateParallax();
            ticking = false;

        });

        ticking = true;
    }

}, { passive: true });

window.addEventListener("resize", updateParallax);

updateParallax();


// ==========================
// GENERATE SAKURA PETALS
// ==========================

if (!reduceMotion) {

    for (let i = 0; i < 25; i++) {

        const petal = document.createElement("div");

        petal.classList.add("petal");

        petal.style.left =
            Math.random() * 100 + "%";

        petal.style.animationDuration =
            6 + Math.random() * 8 + "s";

        petal.style.animationDelay =
            -Math.random() * 10 + "s";

        const size = 7 + Math.random() * 10;

        petal.style.width = size + "px";
        petal.style.height = size * 1.5 + "px";

        petals.appendChild(petal);
    }

}
const welcomeIntro =
    document.getElementById("welcomeIntro");

if (welcomeIntro) {

    setTimeout(function () {

        welcomeIntro.remove();

    }, 3000);

}
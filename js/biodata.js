
// ==========================
// GET ELEMENTS
// ==========================

const intro = document.querySelector(".intro-section");

const decorationLeft =
    document.querySelector(".decoration-left");

const decorationRight =
    document.querySelector(".decoration-right");

const decorationPetals =
    document.querySelector(".decoration-petals");

const introContent =
    document.querySelector(".intro-content");

const chapters =
    document.querySelectorAll(".chapter");

const tableDecoration =
    document.querySelector(".table-decoration");

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// ==========================
// LIMIT VALUE
// ==========================

function clamp(value) {

    return Math.max(0, Math.min(value, 1));

}


// ==========================
// INTRO PARALLAX
// ==========================

function animateIntroduction() {

    const totalScroll =
        intro.offsetHeight - window.innerHeight;

    if (totalScroll <= 0) return;

    const progress = clamp(
        (window.scrollY - intro.offsetTop)
        / totalScroll
    );


    // Left PNG moves towards the centre

    decorationLeft.style.transform = `
        translateX(${-22 - progress * 85}%)
        translateY(${progress * 35}px)
        scale(${1 + progress * 0.1})
    `;


    // Right PNG moves towards the centre

    decorationRight.style.transform = `
        translateX(${22 + progress * 85}%)
        translateY(${-progress * 35}px)
        scale(${1 + progress * 0.1})
    `;


    // Floating petals

    decorationPetals.style.transform = `
        translateY(${progress * 80}px)
        rotate(${progress * 8}deg)
    `;


    // Introduction text

    introContent.style.transform = `
        translateY(${-progress * 40}px)
    `;

    introContent.style.opacity =
        1 - progress * 0.3;

}


// ==========================
// PHOTO FRAME PARALLAX
// ==========================

function animatePhotoFrames() {

    const screenHeight = window.innerHeight;

    const mobile = window.innerWidth <= 900;

    chapters.forEach(function (chapter) {

        const rect =
            chapter.getBoundingClientRect();

        const progress = clamp(

            (screenHeight - rect.top) /
            (screenHeight * 0.9)

        );

        const left =
            chapter.querySelector(".frame-left");

        const right =
            chapter.querySelector(".frame-right");

        const distance = mobile ? 20 : 65;


        // LEFT FRAME

        if (left) {

            left.style.setProperty(
                "--move",
                `${-distance * (1 - progress)}%`
            );

            left.style.setProperty(
                "--vertical",
                `${50 * (1 - progress)}px`
            );

            left.style.setProperty(
                "--rotation",
                `${-15 + progress * 9}deg`
            );

            left.style.setProperty(
                "--depth",
                `${15 * (1 - progress)}deg`
            );

        }


        // RIGHT FRAME

        if (right) {

            right.style.setProperty(
                "--move",
                `${distance * (1 - progress)}%`
            );

            right.style.setProperty(
                "--vertical",
                `${-40 * (1 - progress)}px`
            );

            right.style.setProperty(
                "--rotation",
                `${15 - progress * 9}deg`
            );

            right.style.setProperty(
                "--depth",
                `${-15 * (1 - progress)}deg`
            );

        }

    });

}


// ==========================
// TIMETABLE PARALLAX
// ==========================

function animateTimetable() {

    const timetable =
        document.getElementById("timetable");

    const rect =
        timetable.getBoundingClientRect();

    const progress = clamp(
        (window.innerHeight - rect.top) /
        window.innerHeight
    );

    tableDecoration.style.transform = `
        translateX(${-30 + progress * 35}%)
        translateY(${progress * 40}px)
    `;

}


// ==========================
// UPDATE ALL ANIMATIONS
// ==========================

function updateAnimations() {

    if (reduceMotion) return;

    animateIntroduction();

    animatePhotoFrames();

    animateTimetable();

}


// ==========================
// SCROLL EVENT
// ==========================

let ticking = false;

window.addEventListener("scroll", function () {

    if (!ticking) {

        window.requestAnimationFrame(function () {

            updateAnimations();

            ticking = false;

        });

        ticking = true;

    }

}, { passive: true });

window.addEventListener(
    "resize",
    updateAnimations
);

updateAnimations();


// ==========================
// SCROLL REVEAL
// ==========================

if (
    !reduceMotion &&
    "IntersectionObserver" in window
) {

    document.documentElement.classList.add(
        "js-enabled"
    );

    const observer = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.1
        }

    );

    document.querySelectorAll(".reveal")
        .forEach(function (element) {

            observer.observe(element);

        });

}
// ==========================
// BIODATA BACKGROUND PARALLAX
// ==========================

(function () {

    const biodataBackground =
        document.getElementById("biodataBackground");

    const biodataIntro =
        document.querySelector(".intro-section");

    if (!biodataBackground || !biodataIntro) return;

    const motionPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    function animateBiodataBackground() {

        if (motionPreference.matches) return;

        const totalScroll =
            biodataIntro.offsetHeight -
            window.innerHeight;

        if (totalScroll <= 0) return;

        const progress = Math.max(
            0,
            Math.min(
                1,
                -biodataIntro.getBoundingClientRect().top
                / totalScroll
            )
        );


        // Background zoom

        const scale = 1.1 + progress * 0.25;


        // Background movement

        const moveY =
            progress * window.innerHeight * 0.06;


        // Apply parallax animation

        biodataBackground.style.transform = `
            translateY(${moveY}px)
            scale(${scale})
        `;

    }

    window.addEventListener(
        "scroll",
        animateBiodataBackground,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        animateBiodataBackground
    );

    animateBiodataBackground();

})();
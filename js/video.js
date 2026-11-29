
// ================================
// GET ELEMENTS
// ================================

const intro = document.querySelector(".video-intro");

const scene = document.querySelector(".intro-scene");

const video = document.querySelector(".intro-video");

const overlay = document.querySelector(".video-overlay");

const left = document.querySelector(".deco-left");

const right = document.querySelector(".deco-right");

const dust = document.querySelector(".deco-petals");

const label = document.querySelector(".intro-content .label");

const title = document.querySelector(".intro-content h1");

const description = document.querySelector(
    ".intro-content p:not(.label)"
);

const arrow = document.querySelector(
    ".intro-scene .scroll-indicator"
);

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// ================================
// LIMIT VALUE
// ================================

function clamp(value) {
    return Math.max(0, Math.min(1, value));
}


// ================================
// TEXT ANIMATION
// ================================
// ================================
// TEXT OUTRO ANIMATION
// ================================

function revealText(element, progress) {

    if (!element) return;

    const fadeOut = clamp(
        (progress - 0.60) / 0.40
    );

    element.style.opacity = 1 - fadeOut;

    element.style.transform = `
        translateY(${-fadeOut * 100}px)
        scale(${1 - fadeOut * 0.05})
    `;

    element.style.filter =
        `blur(${fadeOut * 5}px)`;

}


// ================================
// MAIN PARALLAX ANIMATION
// ================================

function animateIntro() {

    if (!intro || !scene || reduceMotion) return;

    const distance =
        intro.offsetHeight - scene.offsetHeight;

    if (distance <= 0) return;

    const progress = clamp(
        -intro.getBoundingClientRect().top / distance
    );

    // TEXT OUTRO ANIMATION

const textFade = clamp(
    (progress - 0.60) / 0.40
);

[label, title, description].forEach(function (element) {

    if (element) {

        element.style.opacity = 1 - textFade;

        element.style.transform =
            `translateY(${-textFade * 100}px)`;

        element.style.filter =
            `blur(${textFade * 5}px)`;

    }

});


    // ============================
    // VIDEO BACKGROUND
    // ============================

    if (video) {

        const scale = 1.25 - progress * 0.10;

        video.style.transform = `
            translateY(${-progress * 25}px)
            scale(${scale})
        `;

        const blur = clamp(
            (progress - 0.75) / 0.25
        ) * 8;

        video.style.filter = `blur(${blur}px)`;

    }


    // ============================
    // DARK OVERLAY
    // ============================

    if (overlay) {

        overlay.style.background =
            `rgba(20, 10, 15, ${0.15 + progress * 0.25})`;

    }


    // ============================
    // TEXT APPEARS WHEN SCROLLING
    // ============================

    revealText(label, progress, 0.01, 0.15);

    revealText(title, progress, 0.05, 0.25);

    revealText(description, progress, 0.15, 0.35);


    // ============================
    // LEFT FILM STRIP
    // ============================

    if (left) {

        left.style.transform = `
            translateX(${-progress * 110}%)
            translateY(${-progress * 50}px)
        `;

        left.style.opacity = 1 - progress;

    }


    // ============================
    // RIGHT FILM STRIP
    // ============================

    if (right) {

        right.style.transform = `
            translateX(${progress * 110}%)
            translateY(${progress * 50}px)
        `;

        right.style.opacity = 1 - progress;

    }


    // ============================
    // FLOATING DUST
    // ============================

    if (dust) {

        dust.style.transform = `
            translateY(${-progress * 100}px)
            scale(${1 + progress * 0.1})
        `;

        dust.style.opacity =
            0.65 * (1 - progress);

    }


    // ============================
    // SCROLL INDICATOR
    // ============================

    if (arrow) {

        const opacity = 1 - clamp(progress / 0.3);

        arrow.style.opacity = opacity;

        arrow.style.pointerEvents =
            opacity > 0.1 ? "auto" : "none";

    }

}


// ================================
// OTHER SECTION PARALLAX
// ================================

function animateDecorations() {

    if (reduceMotion) return;

    const featured = document.querySelector(
        ".featured-section"
    );

    const featuredDecoration = document.querySelector(
        ".featured-decoration"
    );

    const ending = document.querySelector(
        ".ending-section"
    );

    const endingDecoration = document.querySelector(
        ".ending-decoration"
    );

    if (featured && featuredDecoration) {

        const progress = clamp(
            (window.innerHeight -
            featured.getBoundingClientRect().top)
            / window.innerHeight
        );

        featuredDecoration.style.transform = `
            translateX(${-40 + progress * 45}%)
            translateY(${progress * 40}px)
        `;

    }

    if (ending && endingDecoration) {

        const progress = clamp(
            (window.innerHeight -
            ending.getBoundingClientRect().top)
            / window.innerHeight
        );

        endingDecoration.style.transform = `
            translateX(${40 - progress * 45}%)
            translateY(${-progress * 40}px)
        `;

    }

}


// ================================
// UPDATE ANIMATION
// ================================

function updateAnimations() {

    animateIntro();

    animateDecorations();

}

let ticking = false;

window.addEventListener("scroll", function () {

    if (ticking) return;

    ticking = true;

    requestAnimationFrame(function () {

        updateAnimations();

        ticking = false;

    });

}, { passive: true });

window.addEventListener("resize", updateAnimations);

window.addEventListener("load", updateAnimations);

updateAnimations();


// ================================
// SCROLL REVEAL
// ================================

if (!reduceMotion && "IntersectionObserver" in window) {

    document.documentElement.classList.add(
        "js-enabled"
    );

    const observer = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        { threshold: 0.1 }

    );

    document.querySelectorAll(".reveal")
        .forEach(function (element) {

            observer.observe(element);

        });

}


// ================================
// BACKGROUND VIDEO
// ================================

if (video) {

    video.muted = true;

    if (reduceMotion) {

        video.autoplay = false;
        video.pause();

    } else if ("IntersectionObserver" in window) {

        const videoObserver = new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        video.play().catch(() => {});

                    } else {

                        video.pause();

                    }

                });

            },
            { threshold: 0.1 }
        );

        videoObserver.observe(scene || video);

    }

}


// ==========================
// GET ELEMENTS
// ==========================

const intro =
    document.querySelector(".portfolio-intro");

const leftDecoration =
    document.querySelector(".deco-left");

const rightDecoration =
    document.querySelector(".deco-right");

const petals =
    document.querySelector(".deco-petals");

const introText =
    document.querySelector(".intro-text");

const gallerySection =
    document.querySelector(".horizontal-section");

const gallerySticky =
    document.querySelector(".gallery-sticky");

const galleryWindow =
    document.querySelector(".gallery-window");

const galleryTrack =
    document.querySelector(".gallery-track");

const progressFill =
    document.querySelector(".progress-fill");

const galleryHint =
    document.querySelector(".gallery-hint");

const motion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

let travelDistance = 0;


// ==========================
// LIMIT PROGRESS
// ==========================

function clamp(value) {

    return Math.max(0, Math.min(1, value));

}


// ==========================
// PAGE 1: INTRO PARALLAX
// ==========================

function animateIntro() {

    const distance =
        intro.offsetHeight - window.innerHeight;

    if (distance <= 0) return;

    const progress = clamp(

        -intro.getBoundingClientRect().top
        / distance
    );

    const introBackground =
    document.querySelector(".intro-background");

if (introBackground) {

    introBackground.style.transform = `
        scale(${1.08 + progress * 0.10})
        translateY(${progress * 25}px)
    `;

}



    // Left Decoration

    leftDecoration.style.transform = `

        translateX(${-30 + progress * 38}%)

        translateY(${progress * 30}px)

        scale(${1 + progress * 0.15})

    `;


    // Right Decoration

    rightDecoration.style.transform = `

        translateX(${30 - progress * 38}%)

        translateY(${-progress * 30}px)

        scale(${1 + progress * 0.15})

    `;


    // Floating Petals

    petals.style.transform = `

        translateY(${progress * 80}px)

        rotate(${progress * 10}deg)

    `;


    // Introduction Text

    introText.style.transform = `

        translateY(${-progress * 40}px)

    `;

}


// ==========================
// PAGE 3: SETUP GALLERY
// ==========================

function setupGallery() {

    gallerySection.classList.remove(
        "is-horizontal"
    );

    gallerySection.style.height = "";

    galleryTrack.style.transform = "none";

    galleryWindow.scrollLeft = 0;


    // Calculate horizontal movement

    travelDistance = Math.max(

        0,

        galleryWindow.scrollWidth -
        galleryWindow.clientWidth

    );


    // Enable sticky gallery on desktop

    const canPin =

        !motion.matches &&

        window.innerWidth > 900 &&

        window.innerHeight >= 700 &&

        travelDistance > 0;


    if (canPin) {

        gallerySection.classList.add(
            "is-horizontal"
        );


        // Check if gallery fits the screen

        if (
            gallerySticky.scrollHeight >
            gallerySticky.clientHeight + 2
        ) {

            gallerySection.classList.remove(
                "is-horizontal"
            );

        } else {

            gallerySection.style.height =

                gallerySticky.offsetHeight +
                travelDistance + "px";


            galleryHint.textContent =
                "SCROLL TO EXPLORE THE GALLERY";

            return;

        }

    }


    // Mobile and smaller screens

    galleryHint.textContent =

        travelDistance > 0

        ? "SWIPE OR SCROLL SIDEWAYS"

        : "SELECT A PROJECT TO EXPLORE";

}


// ==========================
// HORIZONTAL SCROLL ANIMATION
// ==========================

function animateGallery() {

    if (

        !gallerySection.classList.contains(
            "is-horizontal"
        )

        || travelDistance <= 0

    ) return;


    const progress = clamp(

        -gallerySection.getBoundingClientRect().top

        / travelDistance

    );


    // Move gallery from right to left

    galleryTrack.style.transform = `

        translate3d(

            ${-progress * travelDistance}px,

            0,

            0

        )

    `;


    // Update gallery progress

    progressFill.style.transform =

        `scaleX(${progress})`;

}


// ==========================
// UPDATE ALL ANIMATIONS
// ==========================

function updateAnimations() {

    if (motion.matches) return;

    animateIntro();

    animateGallery();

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


// Recalculate gallery after resizing

function refreshGallery() {

    setupGallery();

    updateAnimations();

}


window.addEventListener(
    "resize",
    refreshGallery
);

window.addEventListener(
    "load",
    refreshGallery
);


if (document.fonts) {

    document.fonts.ready.then(
        refreshGallery
    );

}


motion.addEventListener(
    "change",
    refreshGallery
);


refreshGallery();


// ==========================
// KEYBOARD GALLERY NAVIGATION
// ==========================

galleryTrack.addEventListener(
    "focusin",
    function (event) {

        const card =
            event.target.closest(".project-card");

        if (

            !card ||

            !card.matches(":focus-visible") ||

            !gallerySection.classList.contains(
                "is-horizontal"
            )

        ) return;


        const top =

            gallerySection
                .getBoundingClientRect().top

            + window.scrollY;


        window.scrollTo({

            top: top + Math.min(

                travelDistance,

                card.offsetLeft

            ),

            behavior: "instant"

        });

    }
);


// ==========================
// SCROLL REVEAL
// ==========================

if (

    !motion.matches &&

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

                    observer.unobserve(
                        entry.target
                    );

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
// MISSING IMAGE PLACEHOLDER
// ==========================

document.querySelectorAll(".project-image img")
    .forEach(function (img) {

        function showPlaceholder() {

            img.style.display = "none";

            img.parentElement.classList.add(
                "missing"
            );

        }


        img.addEventListener(
            "error",
            showPlaceholder
        );


        if (

            img.complete &&

            img.naturalWidth === 0

        ) {

            showPlaceholder();

        }

    });


// ==========================
// PROJECT POPUP
// ==========================

const modal =
    document.getElementById("projectModal");

const modalImage =
    document.getElementById("modalImage");

const modalTitle =
    document.getElementById("modalTitle");

const modalDescription =
    document.getElementById("modalDescription");

const modalTools =
    document.getElementById("modalTools");

const closeButton =
    document.querySelector(".close-modal");

let selectedCard = null;


document.querySelectorAll(".project-card")
    .forEach(function (card) {

        card.addEventListener("click", function () {

            selectedCard = card;

            const image =
                card.querySelector("img");


            // Display Project Image

            if (

                image.complete &&

                image.naturalWidth > 0

            ) {

                modalImage.src = image.src;

                modalImage.alt = image.alt;

                modalImage.style.display = "block";

            } else {

                modalImage.removeAttribute("src");

                modalImage.style.display = "none";

            }


            // Display Project Title

            modalTitle.textContent =

                card.querySelector("h3")
                    .textContent;


            // Display Project Description

            modalDescription.textContent =

                card.querySelector(".project-description")
                    .textContent.trim();


            // Display Tools

            modalTools.replaceChildren();

            const tools =
                card.dataset.tools.split("|");


            tools.forEach(function (tool) {

                const tag =
                    document.createElement("span");

                tag.textContent = tool.trim();

                modalTools.appendChild(tag);

            });


            // Open Popup

            modal.showModal();

            document.body.style.overflowY = "hidden";

        });

    });


// ==========================
// CLOSE PROJECT POPUP
// ==========================

closeButton.addEventListener("click", function () {

    modal.close();

});


modal.addEventListener("click", function (event) {

    if (event.target === modal) {

        modal.close();

    }

});


modal.addEventListener("close", function () {

    document.body.style.overflowY = "";

    if (selectedCard) {

        selectedCard.focus({

            preventScroll: true

        });

    }

});


// ==========================
// GET ELEMENTS
// ==========================

const intro =
    document.querySelector(".comments-intro");

const leftDecoration =
    document.querySelector(".deco-left");

const rightDecoration =
    document.querySelector(".deco-right");

const petals =
    document.querySelector(".deco-petals");

const introContent =
    document.querySelector(".intro-content");

const feedbackSection =
    document.querySelector(".feedback-section");

const formLeft =
    document.querySelector(".form-left");

const formRight =
    document.querySelector(".form-right");

const endingSection =
    document.querySelector(".ending-section");

const endingDecoration =
    document.querySelector(".ending-decoration");

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// ==========================
// LIMIT PROGRESS
// ==========================

function clamp(value) {

    return Math.max(0, Math.min(value, 1));

}


// ==========================
// INTRO PARALLAX
// ==========================

function animateIntro() {

    const totalScroll =
        intro.offsetHeight - window.innerHeight;

    if (totalScroll <= 0) return;

    const progress = clamp(
        -intro.getBoundingClientRect().top
        / totalScroll
    );


    // Left decoration moves towards centre

    leftDecoration.style.transform = `
        translateX(${-30 + progress * 38}%)
        translateY(${progress * 30}px)
        scale(${1 + progress * 0.15})
    `;


    // Right decoration moves towards centre

    rightDecoration.style.transform = `
        translateX(${30 - progress * 38}%)
        translateY(${-progress * 30}px)
        scale(${1 + progress * 0.15})
    `;


    // Petals animation

    petals.style.transform = `
        translateY(${progress * 90}px)
        rotate(${progress * 10}deg)
    `;


    // Introduction text

    introContent.style.transform = `
        translateY(${-progress * 40}px)
    `;

}


// ==========================
// FORM DECORATION PARALLAX
// ==========================

function animateDecorations() {

    const rect =
        feedbackSection.getBoundingClientRect();

    const progress = clamp(
        (window.innerHeight - rect.top)
        / window.innerHeight
    );

    formLeft.style.transform = `
        translateX(${-40 + progress * 45}%)
        translateY(${progress * 40}px)
    `;

    formRight.style.transform = `
        translateX(${40 - progress * 45}%)
        translateY(${-progress * 40}px)
    `;


    // Ending decoration

    const endingRect =
        endingSection.getBoundingClientRect();

    const endingProgress = clamp(
        (window.innerHeight - endingRect.top)
        / window.innerHeight
    );

    endingDecoration.style.transform = `
        translateX(${35 - endingProgress * 45}%)
        translateY(${-endingProgress * 40}px)
    `;

}


// ==========================
// UPDATE ANIMATIONS
// ==========================

function updateAnimations() {

    if (reduceMotion) return;

    animateIntro();

    animateDecorations();

}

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
// OPEN AND CLOSE ENVELOPE
// ==========================

const envelope =
    document.getElementById("envelope");

const openLetter =
    document.getElementById("openLetter");

openLetter.addEventListener("click", function () {

    const isOpen =
        envelope.classList.toggle("open");

    if (isOpen) {

        openLetter.textContent =
            "Close the Letter";

    } else {

        openLetter.textContent =
            "Open the Letter";

    }

    openLetter.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


// ==========================
// STAR RATING
// ==========================

const ratingInputs =
    document.querySelectorAll(
        'input[name="rating"]'
    );

const stars =
    document.querySelectorAll(
        ".star-rating label"
    );

const ratingText =
    document.getElementById("ratingText");

let selectedRating = 0;

const ratingMessages = [
    "Select your rating",
    "Needs improvement",
    "Fair",
    "Good",
    "Very good",
    "Excellent!"
];

function displayRating(value) {

    stars.forEach(function (star, index) {

        star.classList.toggle(
            "selected",
            index < value
        );

    });

}

ratingInputs.forEach(function (input) {

    input.addEventListener("change", function () {

        selectedRating =
            Number(input.value);

        displayRating(selectedRating);

        ratingText.textContent =
            ratingMessages[selectedRating];

    });

});


// Star hover effect

stars.forEach(function (star, index) {

    star.addEventListener("mouseenter", function () {

        displayRating(index + 1);

    });

    star.addEventListener("mouseleave", function () {

        displayRating(selectedRating);

    });

});


// ==========================
// CHARACTER COUNTER
// ==========================

const message =
    document.getElementById("message");

const characterCount =
    document.getElementById("characterCount");

message.addEventListener("input", function () {

    characterCount.textContent =
        message.value.length;

    message.setCustomValidity("");

});


// ==========================
// FEEDBACK FORM
// ==========================

const form =
    document.getElementById("feedbackForm");

const submitButton =
    document.getElementById("submitButton");

const previewSection =
    document.getElementById("previewSection");

const previewName =
    document.getElementById("previewName");

const previewRating =
    document.getElementById("previewRating");

const previewCategory =
    document.getElementById("previewCategory");

const previewMessage =
    document.getElementById("previewMessage");


// ==========================
// FORM SUBMISSION
// ==========================

form.addEventListener("submit", function (event) {

    // Prevent page refresh

    event.preventDefault();


    // Get form values

    const visitorName =
        document.getElementById("visitorName")
            .value.trim() || "Anonymous";

    const category =
        document.getElementById("category")
            .value;

    const comment =
        message.value.trim();


    // Validate rating and comment

    if (selectedRating === 0) {

        ratingInputs[0].reportValidity();

        return;

    }

    if (comment === "") {

        message.setCustomValidity(
            "Please enter your comment."
        );

        message.reportValidity();

        return;

    }


    // Display comment preview

    previewName.textContent =
        visitorName;

    previewCategory.textContent =
        category;

    previewMessage.textContent =
        comment;

    previewRating.textContent =
        "★".repeat(selectedRating) +
        "☆".repeat(5 - selectedRating);


    // Show preview section

    previewSection.hidden = false;


    // Scroll towards the preview

    previewSection.scrollIntoView({

        behavior: reduceMotion
            ? "auto"
            : "smooth",

        block: "start"

    });


    // Clear form

    form.reset();

});


// Enable form after JavaScript is loaded

submitButton.disabled = false;


// ==========================
// RESET FORM
// ==========================

form.addEventListener("reset", function () {

    selectedRating = 0;

    displayRating(0);

    ratingText.textContent =
        "Select your rating";

    characterCount.textContent = "0";

    message.setCustomValidity("");

});


// ==========================
// REMOVE COMMENT PREVIEW
// ==========================

const deleteComment =
    document.getElementById("deleteComment");

deleteComment.addEventListener("click", function () {

    previewName.textContent = "";

    previewRating.textContent = "";

    previewCategory.textContent = "";

    previewMessage.textContent = "";

    previewSection.hidden = true;

    feedbackSection.scrollIntoView({

        behavior: reduceMotion
            ? "auto"
            : "smooth"

    });

});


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

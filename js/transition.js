
// =================================
// PAGE TRANSITION
// =================================

(function () {

    // Reduced motion preference

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (reduceMotion.matches) return;


    // CREATE TRANSITION ELEMENT

    const transition =
        document.createElement("div");

    transition.className = "page-transition entering";

    transition.setAttribute("aria-hidden", "true");

    document.body.appendChild(transition);


    let isTransitioning = false;


    // ENTER PAGE ANIMATION

    setTimeout(function () {

        transition.classList.remove("entering");

    }, 650);


    // WEBSITE PAGES

    const pages = [

        "homepage.html",
        "biodata.html",
        "portfolio.html",
        "video.html",
        "comment.html"

    ];


    // DETECT LINK CLICK

    document.addEventListener("click", function (event) {

        const link = event.target.closest("a[href]");

        if (!link || event.defaultPrevented) return;

        if (
            event.ctrlKey ||
            event.shiftKey ||
            event.metaKey ||
            event.altKey ||
            event.button !== 0
        ) return;

        if (
            link.target &&
            link.target !== "_self"
        ) return;

        if (link.hasAttribute("download")) return;


        const href = link.getAttribute("href");

        const pageName = href.replace(/^\.\//, "");


        // Only apply to website pages

        if (!pages.includes(pageName)) return;


        // Skip current page

        if (link.href === window.location.href) return;


        // Stop normal navigation temporarily

        event.preventDefault();

        if (isTransitioning) return;

        isTransitioning = true;


        // START EXIT ANIMATION

        transition.classList.remove("entering");

        transition.classList.add("leaving");


        // OPEN NEXT PAGE

        setTimeout(function () {

            window.location.href = link.href;

        }, 650);

    });


    // RESET WHEN USING BROWSER BACK BUTTON

    window.addEventListener("pageshow", function (event) {

        if (event.persisted) {

            transition.classList.remove(
                "entering",
                "leaving"
            );

            isTransitioning = false;

        }

    });

})();

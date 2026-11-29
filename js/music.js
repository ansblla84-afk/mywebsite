
// =================================
// BACKGROUND MUSIC
// =================================

(function () {

    // CREATE AUDIO

    const music = new Audio("music/music.mp3");

    music.loop = true;

    music.volume = 0.99;

    music.preload = "auto";


    // =================================
    // CREATE MUSIC BUTTON
    // =================================

    const musicButton =
        document.createElement("button");

    musicButton.className = "music-button";

    musicButton.type = "button";

    musicButton.setAttribute(
        "aria-label",
        "Play background music"
    );

    musicButton.innerHTML = `

        <span class="music-icon">♫</span>

        <span class="music-info">

            <strong>Background Music</strong>

            <small class="music-status">
                Tap to play
            </small>

        </span>

        <span class="music-action">▶</span>

    `;

    document.body.appendChild(musicButton);


    const musicStatus =
        musicButton.querySelector(".music-status");

    const musicAction =
        musicButton.querySelector(".music-action");


    // =================================
    // SAVE MUSIC SETTINGS
    // =================================

    function saveMusic() {

        try {

            sessionStorage.setItem(
                "musicTime",
                music.currentTime
            );

            sessionStorage.setItem(
                "musicPlaying",
                String(!music.paused)
            );

        } catch (error) {

            console.log("Music storage unavailable.");

        }

    }


    // =================================
    // UPDATE BUTTON
    // =================================

    function updateButton() {

        if (!music.paused) {

            musicButton.classList.add("playing");

            musicStatus.textContent = "Now playing";

            musicAction.textContent = "Ⅱ";

            musicButton.setAttribute(
                "aria-label",
                "Pause background music"
            );

        } else {

            musicButton.classList.remove("playing");

            musicStatus.textContent = "Tap to play";

            musicAction.textContent = "▶";

            musicButton.setAttribute(
                "aria-label",
                "Play background music"
            );

        }

    }


    // =================================
    // PLAY AND PAUSE MUSIC
    // =================================

    musicButton.addEventListener("click", async function () {

        if (music.paused) {

            try {

                await music.play();

            } catch (error) {

                musicStatus.textContent =
                    "Audio unavailable";

                console.log(error);

            }

        } else {

            music.pause();

        }

        updateButton();

        saveMusic();

    });


    // =================================
    // CONTINUE MUSIC ON NEXT PAGE
    // =================================

    music.addEventListener("loadedmetadata", function () {

        try {

            const savedTime = Number(
                sessionStorage.getItem("musicTime") || 0
            );

            const wasPlaying =
                sessionStorage.getItem("musicPlaying");

            if (savedTime >= 0 &&
                savedTime < music.duration) {

                music.currentTime = savedTime;

            }

            if (wasPlaying === "true") {

                music.play().catch(function () {

                    musicStatus.textContent =
                        "Tap to resume";

                });

            }

        } catch (error) {

            console.log("Music storage unavailable.");

        }

    });


    // =================================
    // AUDIO EVENTS
    // =================================

    music.addEventListener("play", updateButton);

    music.addEventListener("pause", updateButton);

    music.addEventListener("error", function () {

        musicStatus.textContent = "Audio unavailable";

    });


    // =================================
    // PAUSE MUSIC WHEN WATCHING VIDEO
    // =================================

    document.addEventListener("play", function (event) {

        if (

            event.target instanceof HTMLVideoElement &&

            !event.target.muted &&

            event.target.volume > 0

        ) {

            music.pause();

            saveMusic();

        }

    }, true);


    // =================================
    // SAVE BEFORE CHANGING PAGE
    // =================================

    window.addEventListener("pagehide", saveMusic);

})();

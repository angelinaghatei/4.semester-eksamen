// =========================================
// HERO SLIDER
// Skifter billede hvert 5. sekund, og man kan klikke på prikkerne.
// =========================================

const slides = document.querySelectorAll(".slide");
const prikContainer = document.querySelector(".prikker");

let nuvaerende = 0;
let timer;

// Kører kun hvis siden har en slider
if (slides.length > 0) {
    // Lav en prik for hvert billede
    slides.forEach(function (slide, index) {
        const prik = document.createElement("button");
        prik.classList.add("prik");
        prik.setAttribute("aria-label", "Vis billede " + (index + 1));

        prik.addEventListener("click", function () {
            visSlide(index);
            startTimer(); // nulstil timeren når man klikker
        });

        prikContainer.appendChild(prik);
    });

    visSlide(0);
    startTimer();
}

function visSlide(index) {
    const prikker = document.querySelectorAll(".prik");

    slides[nuvaerende].classList.remove("aktiv");
    prikker[nuvaerende].classList.remove("aktiv");

    nuvaerende = index;

    slides[nuvaerende].classList.add("aktiv");
    prikker[nuvaerende].classList.add("aktiv");
}

function startTimer() {
    clearInterval(timer);
    timer = setInterval(function () {
        const naeste = (nuvaerende + 1) % slides.length;
        visSlide(naeste);
    }, 5000);
}

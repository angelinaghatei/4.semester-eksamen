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


// =========================================
// PRODUKT-SLIDERE
// =========================================

const produktSlidere = document.querySelectorAll(".produkt-slider");

produktSlidere.forEach(function (slider) {
    const liste = slider.querySelector(".produkt-liste");
    const venstre = slider.querySelector(".pil-venstre");
    const hoejre = slider.querySelector(".pil-hoejre");

    // Hvor langt der skal scrolles: bredden af ét kort + mellemrummet
    function kortBredde() {
        const kort = liste.querySelector(".produkt-kort");
        const mellemrum = parseFloat(getComputedStyle(liste).gap);
        return kort.offsetWidth + mellemrum;
    }

    venstre.addEventListener("click", function () {
        liste.scrollBy({ left: -kortBredde() });
    });

    hoejre.addEventListener("click", function () {
        liste.scrollBy({ left: kortBredde() });
    });
});


// =========================================
// ANMELDELSER
// Viser én anmeldelse ad gangen. Pile og prikker skifter anmeldelse.
// =========================================

const anmeldelser = document.querySelectorAll(".anmeldelse");
const anmPrikContainer = document.querySelector(".anm-prikker");
let aktivAnmeldelse = 0;

if (anmeldelser.length > 0) {
    // Lav en prik for hver anmeldelse
    anmeldelser.forEach(function (anmeldelse, index) {
        const prik = document.createElement("button");
        prik.classList.add("anm-prik");
        prik.setAttribute("aria-label", "Vis anmeldelse " + (index + 1));
        prik.addEventListener("click", function () {
            visAnmeldelse(index);
        });
        anmPrikContainer.appendChild(prik);
    });

    document.querySelector(".anm-forrige").addEventListener("click", function () {
        // + anmeldelser.length sørger for, at vi hopper til den sidste, når vi er ved den første
        visAnmeldelse((aktivAnmeldelse - 1 + anmeldelser.length) % anmeldelser.length);
    });

    document.querySelector(".anm-naeste").addEventListener("click", function () {
        visAnmeldelse((aktivAnmeldelse + 1) % anmeldelser.length);
    });

    visAnmeldelse(0);
}

function visAnmeldelse(index) {
    const prikker = document.querySelectorAll(".anm-prik");

    anmeldelser[aktivAnmeldelse].classList.remove("aktiv");
    prikker[aktivAnmeldelse].classList.remove("aktiv");

    aktivAnmeldelse = index;

    anmeldelser[aktivAnmeldelse].classList.add("aktiv");
    prikker[aktivAnmeldelse].classList.add("aktiv");
}


// =========================================
// NYHEDSBREV
// =========================================

const nyhedsbrevForm = document.querySelector(".nyhedsbrev-form");

if (nyhedsbrevForm) {
    nyhedsbrevForm.addEventListener("submit", function (event) {
        event.preventDefault(); // stop siden i at genindlæse

        nyhedsbrevForm.hidden = true;
        document.querySelector(".nyhedsbrev-tak").hidden = false;
    });
}


// =========================================
// TOMME LINKS
// Links med href="#" (sider der ikke findes endnu) skal ikke gøre noget,
// når man klikker. Ellers hopper siden op til toppen.
// =========================================

const tommeLinks = document.querySelectorAll('a[href="#"]');

tommeLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault();
    });
});


// =========================================
// BURGERMENU (mobil)
// =========================================

const burger = document.querySelector(".burger");
const hovedmenu = document.querySelector(".hovedmenu");
const lukMenu = document.querySelector(".luk-menu");

function aabnMenu() {
    hovedmenu.classList.add("aaben");
    burger.setAttribute("aria-expanded", "true");
    lukMenu.focus(); // flyt fokus ind i menuen (godt for tastatur og skærmlæser)
}

function lukMenuen() {
    hovedmenu.classList.remove("aaben");
    burger.setAttribute("aria-expanded", "false");
}

if (burger) {
    burger.addEventListener("click", aabnMenu);
    lukMenu.addEventListener("click", lukMenuen);

    // Luk når man klikker på et link i menuen (fx "Om os")
    hovedmenu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", lukMenuen);
    });

    // Pilene ved Produkter og Om os folder undermenuen ud/ind (kun synlige på mobil)
    document.querySelectorAll(".undermenu-knap").forEach(function (knap) {
        knap.addEventListener("click", function () {
            const punkt = knap.closest(".har-undermenu");
            const aaben = punkt.classList.toggle("aaben");
            knap.setAttribute("aria-expanded", aaben ? "true" : "false");
        });
    });

    // Luk med Escape-tasten
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && hovedmenu.classList.contains("aaben")) {
            lukMenuen();
            burger.focus();
        }
    });
}


// =========================================
// KONTAKTFORMULAR
// =========================================

const kontaktForm = document.querySelector(".kontakt-form");

if (kontaktForm) {
    kontaktForm.addEventListener("submit", function (event) {
        event.preventDefault();

        kontaktForm.hidden = true;
        document.querySelector(".kontakt-tak").hidden = false;
    });
}


// =========================================
// SØGEFELT
// =========================================

const soegefelt = document.querySelector(".soegefelt");
const soegKnapper = document.querySelectorAll(".soeg-knap");
let sidsteSoegKnap = null; // så fokus kan sendes tilbage til den knap, man kom fra

function visSoegefelt(aaben) {
    soegefelt.hidden = !aaben;
    soegKnapper.forEach(function (knap) {
        knap.setAttribute("aria-expanded", aaben ? "true" : "false");
    });
    if (aaben) {
        soegefelt.querySelector("input").focus(); // man kan skrive med det samme
    }
}

if (soegefelt) {
    soegKnapper.forEach(function (knap) {
        knap.addEventListener("click", function () {
            sidsteSoegKnap = knap;
            visSoegefelt(soegefelt.hidden); // skjult -> åbn, åben -> luk
        });
    });

    // Luk med Escape og send fokus tilbage til søgeikonet
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && !soegefelt.hidden) {
            visSoegefelt(false);
            if (sidsteSoegKnap) sidsteSoegKnap.focus();
        }
    });

    soegefelt.addEventListener("submit", function (event) {
        event.preventDefault();
    });
}

/* Scripts propios de la página: index */
const ROOT = document.body.dataset.root || "";
const BRAND = document.body.dataset.brand || "Terra Homes";

const slides = [ROOT + "imgs/casa-1.jpg", ROOT + "imgs/casa-2.png", ROOT + "imgs/casa-3.jpg"];
let idx = 0;
const imgEl = document.getElementById("hero-img");

function goTo(n) {
    imgEl.style.opacity = "0";
    setTimeout(() => {
        imgEl.src = slides[n];
        imgEl.style.opacity = "1";
    }, 300);
}

document.getElementById("h-prev").addEventListener("click", () => {
    idx = (idx - 1 + slides.length) % slides.length;
    goTo(idx);
});

document.getElementById("h-next").addEventListener("click", () => {
    idx = (idx + 1) % slides.length;
    goTo(idx);
});

setInterval(() => {
    idx = (idx + 1) % slides.length;
    goTo(idx);
}, 6000);

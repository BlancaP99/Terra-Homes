/* Scripts propios de la página: inmueble-alquiler */
const ROOT = document.body.dataset.root || "";
const BRAND = document.body.dataset.brand || "Terra Homes";

const galleryImages = [ROOT + "imgs/casa-1.jpg", ROOT + "imgs/casa-2.png", ROOT + "imgs/casa-3.jpg"];
let galleryIndex = 0;
const mainImg = document.getElementById("main-property-img");
const thumbs = document.querySelectorAll(".thumb");

function setGalleryImage(index) {
    galleryIndex = index;
    mainImg.src = galleryImages[galleryIndex % galleryImages.length];

    thumbs.forEach((thumb, i) => {
        thumb.classList.toggle("active", i % galleryImages.length === galleryIndex % galleryImages.length);
    });
}

document.getElementById("gallery-prev").addEventListener("click", () => {
    galleryIndex = (galleryIndex - 1 + galleryImages.length) % galleryImages.length;
    setGalleryImage(galleryIndex);
});

document.getElementById("gallery-next").addEventListener("click", () => {
    galleryIndex = (galleryIndex + 1) % galleryImages.length;
    setGalleryImage(galleryIndex);
});

thumbs.forEach((thumb, i) => {
    thumb.addEventListener("click", () => {
        const imgSrc = thumb.getAttribute("data-img");
        mainImg.src = imgSrc;

        thumbs.forEach((t) => t.classList.remove("active"));
        thumb.classList.add("active");
    });
});

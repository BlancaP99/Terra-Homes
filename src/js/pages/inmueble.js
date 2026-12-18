/* Scripts propios de la página: inmueble */
const ROOT = document.body.dataset.root || "";
const BRAND = document.body.dataset.brand || "Terra Homes";

const galleryImages = [ROOT + "imgs/casa-1.jpg", ROOT + "imgs/casa-2.png", ROOT + "imgs/casa-3.jpg"];
let galleryIndex = 0;
const mainImg = document.getElementById("main-property-img");
const thumbs = document.querySelectorAll(".thumb");

function setGalleryImage(index) {
    galleryIndex = (index + galleryImages.length) % galleryImages.length;
    mainImg.src = galleryImages[galleryIndex];

    thumbs.forEach((thumb) => {
        const thumbImg = thumb.getAttribute("data-img");
        thumb.classList.toggle("active", thumbImg === galleryImages[galleryIndex]);
    });
}

document.getElementById("gallery-prev").addEventListener("click", () => {
    setGalleryImage(galleryIndex - 1);
});

document.getElementById("gallery-next").addEventListener("click", () => {
    setGalleryImage(galleryIndex + 1);
});

thumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {
        const imgSrc = thumb.getAttribute("data-img");
        const foundIndex = galleryImages.indexOf(imgSrc);

        if (foundIndex !== -1) {
            setGalleryImage(foundIndex);
        } else {
            mainImg.src = imgSrc;
            thumbs.forEach((t) => t.classList.remove("active"));
            thumb.classList.add("active");
        }
    });

    thumb.addEventListener("dblclick", () => {
        const imgSrc = thumb.getAttribute("data-img");
        openLightbox(imgSrc);
    });
});

/* =========================
   LIGHTBOX / ZOOM PANTALLA COMPLETA
========================= */

const lightbox = document.getElementById("image-lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");

function openLightbox(src) {
    const currentSrc = src || mainImg.src;
    lightboxImg.src = currentSrc;
    lightboxImg.alt = mainImg.alt || "Imagen ampliada del inmueble";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
    document.body.style.overflow = "";
}

function updateLightboxImage(index) {
    setGalleryImage(index);
    lightboxImg.src = galleryImages[galleryIndex];
}

mainImg.addEventListener("click", () => {
    openLightbox(mainImg.src);
});

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

lightboxPrev.addEventListener("click", (event) => {
    event.stopPropagation();
    updateLightboxImage(galleryIndex - 1);
});

lightboxNext.addEventListener("click", (event) => {
    event.stopPropagation();
    updateLightboxImage(galleryIndex + 1);
});

document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("open")) return;

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowLeft") {
        updateLightboxImage(galleryIndex - 1);
    }

    if (event.key === "ArrowRight") {
        updateLightboxImage(galleryIndex + 1);
    }
});

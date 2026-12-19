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

/* =========================================================
   CALENDARIO DE DISPONIBILIDAD DEL FORMULARIO
   Los días ocupados se leen del bloque <script id="disponibilidad"> de la página.
========================================================= */
(function () {
    const daysEl = document.getElementById("availability-days");
    if (!daysEl) return;

    const MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
    const WEEKDAYS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

    const monthEl = document.getElementById("availability-month");
    const prevBtn = document.querySelector('.availability-nav[data-move="-1"]');
    const nextBtn = document.querySelector('.availability-nav[data-move="1"]');
    const outIn = document.getElementById("valor-llegada");
    const outOut = document.getElementById("valor-salida");
    const fieldIn = document.getElementById("llegada");
    const fieldOut = document.getElementById("salida");

    const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
    const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
    const show = d => `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Noches ocupadas: desde la entrada hasta el día antes de la salida
    const busy = new Set();
    try {
        const data = JSON.parse(document.getElementById("disponibilidad").textContent);
        for (const [from, to] of data.ocupado || []) {
            for (let d = parse(from); d < parse(to); d = addDays(d, 1)) busy.add(iso(d));
        }
    } catch (e) {
        console.warn("Disponibilidad no válida", e);
    }

    const isBusy = d => d < today || busy.has(iso(d));
    const nightsFree = (from, to) => {
        for (let d = from; d < to; d = addDays(d, 1)) if (isBusy(d)) return false;
        return true;
    };

    let view = new Date(today.getFullYear(), today.getMonth(), 1);
    let start = null;
    let end = null;

    function update() {
        outIn.textContent = start ? show(start) : "—";
        outOut.textContent = end ? show(end) : "—";
        fieldIn.value = start ? iso(start) : "";
        fieldOut.value = end ? iso(end) : "";
    }

    function render() {
        const year = view.getFullYear();
        const month = view.getMonth();
        monthEl.textContent = `${MONTHS[month]} ${year}`;
        prevBtn.disabled = year === today.getFullYear() && month === today.getMonth();

        const first = new Date(year, month, 1);
        const lead = (first.getDay() + 6) % 7;
        const cells = Math.ceil((lead + new Date(year, month + 1, 0).getDate()) / 7) * 7;
        let html = "";

        for (let i = 0; i < cells; i++) {
            const d = new Date(year, month, 1 - lead + i);
            const outside = d.getMonth() !== month;
            const cls = ["day"];
            let label = `${WEEKDAYS[d.getDay()]} ${d.getDate()} de ${MONTHS[d.getMonth()]}`;
            const busyDay = isBusy(d);
            const canCheckout = busyDay && start && !end && d > start && d >= today && nightsFree(start, d);

            if (outside) cls.push("is-outside");
            if (busyDay) cls.push("is-busy");
            if (canCheckout) cls.push("is-checkout");
            if (start && iso(d) === iso(start)) cls.push("is-start");
            if (end && iso(d) === iso(end)) cls.push("is-end");
            if (start && end && d > start && d < end) cls.push("is-range");
            label += busyDay && !canCheckout ? ", no disponible" : ", disponible";

            html += outside
                ? `<span class="${cls.join(" ")}" aria-hidden="true"></span>`
                : `<button type="button" class="${cls.join(" ")}" data-date="${iso(d)}" aria-label="${label}"${busyDay && !canCheckout ? ' aria-disabled="true"' : ""}${cls.includes("is-start") || cls.includes("is-end") ? ' aria-pressed="true"' : ""}>${d.getDate()}</button>`;
        }
        daysEl.innerHTML = html;
    }

    daysEl.addEventListener("click", e => {
        const btn = e.target.closest("button.day");
        if (!btn || btn.getAttribute("aria-disabled") === "true") return;
        const d = parse(btn.dataset.date);

        if (!start || end || d <= start) {
            // Nueva llegada (un día ocupado solo puede ser salida)
            if (isBusy(d)) return;
            start = d;
            end = null;
        } else if (nightsFree(start, d)) {
            end = d;
        } else {
            start = isBusy(d) ? start : d;
            end = null;
        }
        update();
        render();
    });

    prevBtn.addEventListener("click", () => { view = new Date(view.getFullYear(), view.getMonth() - 1, 1); render(); });
    nextBtn.addEventListener("click", () => { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); render(); });
    document.getElementById("availability-clear").addEventListener("click", () => { start = end = null; update(); render(); });

    update();
    render();
})();

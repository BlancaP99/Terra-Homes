/* Botón «Búsqueda avanzada / Búsqueda simple» de Ventas y Alquileres */
const advancedToggle = document.getElementById("advanced-toggle");
const advancedPanel = document.getElementById("advanced-panel");

if (advancedToggle && advancedPanel) {
    advancedToggle.addEventListener("click", () => {
        const isOpen = advancedPanel.classList.toggle("open");
        advancedToggle.textContent = isOpen ? "Búsqueda simple" : "Búsqueda avanzada";
        advancedToggle.setAttribute("aria-expanded", String(isOpen));
    });
}

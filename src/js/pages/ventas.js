/* Scripts propios de la página: ventas */
const ROOT = document.body.dataset.root || "";
const BRAND = document.body.dataset.brand || "Terra Homes";

const advancedToggle = document.getElementById("advanced-toggle");
const advancedPanel = document.getElementById("advanced-panel");

advancedToggle.addEventListener("click", () => {
    const isOpen = advancedPanel.classList.toggle("open");
    advancedToggle.textContent = isOpen ? "Simple Search" : "Advanced Search";
});

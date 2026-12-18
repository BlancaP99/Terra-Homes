/* Menú móvil común a todas las páginas */
const mobNav = document.getElementById("mob-nav");
const ham = document.getElementById("nav-ham");
const mobClose = document.getElementById("mob-close");

function closeMob() {
    mobNav.classList.remove("open");
    document.body.style.overflow = "";
    ham.setAttribute("aria-expanded", "false");
}

ham.addEventListener("click", () => {
    mobNav.classList.add("open");
    document.body.style.overflow = "hidden";
    ham.setAttribute("aria-expanded", "true");
    mobClose.focus();
});

mobClose.addEventListener("click", () => {
    closeMob();
    ham.focus();
});

mobNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMob));

document.addEventListener("keydown", (e) => {
    if (!mobNav.classList.contains("open")) return;
    if (e.key === "Escape") {
        closeMob();
        ham.focus();
    }
    if (e.key === "Tab") {
        const items = [...mobNav.querySelectorAll("button, a")];
        if (e.shiftKey && document.activeElement === items[0]) {
            e.preventDefault();
            items.at(-1).focus();
        } else if (!e.shiftKey && document.activeElement === items.at(-1)) {
            e.preventDefault();
            items[0].focus();
        }
    }
});

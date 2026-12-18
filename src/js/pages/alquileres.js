/* Scripts propios de la página: alquileres */
const ROOT = document.body.dataset.root || "";
const BRAND = document.body.dataset.brand || "Terra Homes";

const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
];

let currentDate = new Date();
let activeInput = null;
let selectedDates = {
    checkin: null,
    checkout: null,
};

function formatDate(date) {
    const d = String(date.getDate()).padStart(2, "0");
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const y = date.getFullYear();
    return `${d}/${m}/${y}`;
}

function createCalendar(input) {
    closeCalendars();

    activeInput = input;
    const key = input.dataset.calendar;
    const popover = document.createElement("div");
    popover.className = "calendar-popover open";

    input.parentElement.appendChild(popover);

    function renderCalendar() {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        const firstDay = new Date(year, month, 1);
        const startDay = (firstDay.getDay() + 6) % 7;
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const daysInPrevMonth = new Date(year, month, 0).getDate();

        let html = `
                <div class="calendar-head">
                    <button class="cal-btn" type="button" data-action="prev">‹</button>
                    <div class="calendar-title">${monthNames[month]} ${year}</div>
                    <button class="cal-btn" type="button" data-action="next">›</button>
                </div>

                <div class="calendar-week">
                    <span>Mo</span>
                    <span>Tu</span>
                    <span>We</span>
                    <span>Th</span>
                    <span>Fr</span>
                    <span>Sa</span>
                    <span>Su</span>
                </div>

                <div class="calendar-days">
            `;

        for (let i = startDay - 1; i >= 0; i--) {
            html += `<button class="calendar-day muted" type="button">${daysInPrevMonth - i}</button>`;
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(year, month, day);
            const selected = selectedDates[key] && formatDate(date) === formatDate(selectedDates[key]);
            html += `<button class="calendar-day ${selected ? "selected" : ""}" type="button" data-day="${day}">${day}</button>`;
        }

        const totalCells = startDay + daysInMonth;
        const nextDays = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);

        for (let day = 1; day <= nextDays; day++) {
            html += `<button class="calendar-day muted" type="button">${day}</button>`;
        }

        html += `</div>`;

        popover.innerHTML = html;

        popover.querySelector('[data-action="prev"]').addEventListener("click", () => {
            currentDate = new Date(year, month - 1, 1);
            renderCalendar();
        });

        popover.querySelector('[data-action="next"]').addEventListener("click", () => {
            currentDate = new Date(year, month + 1, 1);
            renderCalendar();
        });

        popover.querySelectorAll("[data-day]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const selectedDay = Number(btn.dataset.day);
                const selectedDate = new Date(year, month, selectedDay);
                selectedDates[key] = selectedDate;
                input.value = formatDate(selectedDate);
                closeCalendars();
            });
        });
    }

    renderCalendar();
}

function closeCalendars() {
    document.querySelectorAll(".calendar-popover").forEach((cal) => cal.remove());
}

document.querySelectorAll(".date-trigger").forEach((input) => {
    input.addEventListener("click", (e) => {
        e.stopPropagation();
        createCalendar(input);
    });
});

document.addEventListener("click", (e) => {
    if (!e.target.closest(".date-wrap")) {
        closeCalendars();
    }
});

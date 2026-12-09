/* =================================
   MY SCHEDULE PAGE
   Reads data through ApiService and
   renders the week grid + day view.
================================= */

const SchedulePage = {
    events: [],
    selectedDay: "All",

    async init() {

    try {

        this.events = await ApiService.getSchedule();

        this.renderTodayBadge();
        this.renderStats();
        this.renderChips();
        this.render();

    } catch (error) {

        console.error("Failed to load schedule:", error);

        document.getElementById("week-view").innerHTML =
            "<p>Unable to load schedule. Please try again.</p>";

    }
},
    todayName() {
        return ["Sunday", "Monday", "Tuesday", "Wednesday",
                "Thursday", "Friday", "Saturday"][new Date().getDay()];
    },

    formatTime(time24) {
        const [h, m] = time24.split(":").map(Number);
        const suffix = h >= 12 ? "PM" : "AM";
        const hour12 = h % 12 === 0 ? 12 : h % 12;
        return `${hour12}:${String(m).padStart(2, "0")} ${suffix}`;
    },

    sortedEvents(events) {
        return [...events].sort((a, b) => a.start.localeCompare(b.start));
    },

    eventsForDay(day) {
        return this.sortedEvents(this.events.filter(e => e.day === day));
    },

    renderTodayBadge() {
        const badge = document.getElementById("today-badge");
        badge.textContent = `Today: ${this.todayName()}`;
    },

    renderStats() {
        const today = this.todayName();
        const todayEvents = this.eventsForDay(today);
        const row = document.getElementById("stats-row");
        row.innerHTML = `
            <div class="card stat-card">
                <span class="stat-number">${this.events.length}</span>
                <span class="stat-label">Classes this week</span>
            </div>
            <div class="card stat-card">
                <span class="stat-number">${todayEvents.length}</span>
                <span class="stat-label">Classes today</span>
            </div>
            <div class="card stat-card">
                <span class="stat-number">${SCHEDULE_DAYS.length}</span>
                <span class="stat-label">Study days</span>
            </div>
        `;
    },

    renderChips() {
        const container = document.getElementById("filter-chips");
        const days = ["All", ...SCHEDULE_DAYS];
        container.innerHTML = "";
        days.forEach(day => {
            const chip = document.createElement("button");
            chip.className = "chip" + (day === this.selectedDay ? " active" : "");
            chip.textContent = day;
            chip.addEventListener("click", () => {
                this.selectedDay = day;
                this.renderChips();
                this.render();
            });
            container.appendChild(chip);
        });
    },

    typeBadge(type) {
        return `<span class="badge badge-${type}">${type}</span>`;
    },

    eventCard(event) {
        return `
            <div class="event-card event-${event.type}">
                <div class="event-time">
                    ${this.formatTime(event.start)} - ${this.formatTime(event.end)}
                </div>
                <div class="event-course">${event.courseCode}: ${event.courseName}</div>
                <div class="event-meta">${event.doctor}</div>
                <div class="event-meta">${event.room}</div>
                ${this.typeBadge(event.type)}
            </div>
        `;
    },

    render() {
        const weekView = document.getElementById("week-view");
        const dayView = document.getElementById("day-view");

        if (this.selectedDay === "All") {
            dayView.classList.add("hidden");
            weekView.classList.remove("hidden");
            this.renderWeek(weekView);
        } else {
            weekView.classList.add("hidden");
            dayView.classList.remove("hidden");
            this.renderDay(dayView, this.selectedDay);
        }
    },

    renderWeek(container) {
        const today = this.todayName();
        container.innerHTML = "";
        SCHEDULE_DAYS.forEach(day => {
            const events = this.eventsForDay(day);
            const column = document.createElement("div");
            column.className = "day-column" + (day === today ? " today" : "");
            column.innerHTML = `
                <div class="day-title">
                    ${day}
                    ${day === today ? '<span class="badge">Today</span>' : ""}
                </div>
                ${events.length
                    ? events.map(e => this.eventCard(e)).join("")
                    : '<div class="empty-day">No classes</div>'}
            `;
            container.appendChild(column);
        });
    },

    renderDay(container, day) {
        const events = this.eventsForDay(day);
        container.innerHTML = `
            <h2>${day}</h2>
            <div class="day-list">
                ${events.length
                    ? events.map(e => `
                        <div class="day-list-item event-${e.type}">
                            <div class="day-list-time">
                                <strong>${this.formatTime(e.start)}</strong>
                                <span>${this.formatTime(e.end)}</span>
                            </div>
                            <div class="day-list-info">
                                <div class="event-course">${e.courseCode}: ${e.courseName}</div>
                                <div class="event-meta">${e.doctor} &middot; ${e.room}</div>
                            </div>
                            ${this.typeBadge(e.type)}
                        </div>
                    `).join("")
                    : '<div class="empty-day">No classes on this day. Enjoy!</div>'}
            </div>
        `;
    }
};

document.addEventListener("DOMContentLoaded", () => SchedulePage.init());
const fullName = user.user_metadata.full_name || "Student";

const navbarName = document.getElementById("navbarStudentName");

if (navbarName) {
    navbarName.textContent = fullName;
}
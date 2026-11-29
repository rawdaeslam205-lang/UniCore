// UNICORE page interactions
document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation
  const menuButton = document.querySelector(".menu-toggle");
  if (menuButton) menuButton.addEventListener("click", () => {
    const nav = menuButton.closest("header").querySelector(".main-nav");
    const isOpen = nav.classList.toggle("nav-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
  // Demo profile helpers
  const getUser = () => { try { return JSON.parse(localStorage.getItem("unicoreUser") || "null"); } catch { return null; } };
  const saveUser = user => localStorage.setItem("unicoreUser", JSON.stringify(user));
  // Password visibility buttons
  document.querySelectorAll(".toggle-password").forEach(button => button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.target);
    if (!input) return; input.type = input.type === "password" ? "text" : "password";
    button.textContent = input.type === "password" ? "Show" : "Hide";
  }));
  // Logout
  const logout = document.getElementById("logoutBtn");
  if (logout) logout.addEventListener("click", () => { if (confirm("Log out of UNICORE?")) { localStorage.removeItem("unicoreUser"); location.href = "index.html"; } });
  // Load schedule data from the backend and let the student filter it.
  const list = document.getElementById("scheduleList");
  if (list) {
    let schedule = {};
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
    let day = "Monday", offset = 0, filter = "all";
    const dayNumbers = {Monday:24,Tuesday:25,Wednesday:26,Thursday:27,Friday:28};
    async function loadSchedule() {
      try {
        const response = await fetch("/api/schedule");
        const data = await response.json();
        data.classes.forEach(item => (schedule[item.day] ||= []).push(item));
        render();
      } catch (error) {
        list.innerHTML = '<p class="form-message error">Could not load schedule. Make sure the backend is running.</p>';
      }
    }
    function render() {
      const items = (schedule[day] || []).filter(x => filter === "all" || x.class_type === filter);
      list.innerHTML = items.map(x => `<article class="schedule-item"><div class="schedule-time"><strong>${x.start_time}</strong><small>${x.end_time}</small></div><div class="schedule-marker ${x.color}"></div><div class="schedule-class"><div class="schedule-class-top"><span class="pill pill-${x.color}">${x.class_type}</span><span class="schedule-duration">${x.start_time} – ${x.end_time}</span></div><h3>${x.course}</h3><p>${x.instructor}</p><div class="schedule-location">⌖ ${x.room}</div></div></article>`).join("");
      document.getElementById("scheduleEmpty").hidden = items.length > 0;
      document.getElementById("dayClassCount").textContent = `${items.length} ${items.length === 1 ? "class" : "classes"}`;
      document.getElementById("selectedDayLabel").textContent = `${day.toUpperCase()} · NOV ${dayNumbers[day] + offset * 7}`;
      document.getElementById("selectedDayTitle").textContent = `Your ${day}`;
      document.querySelectorAll(".week-tab").forEach(tab => tab.classList.toggle("active", tab.dataset.day === day));
      document.getElementById("weekLabel").textContent = `Nov ${24 + offset * 7} – ${28 + offset * 7}`;
    }
    document.querySelectorAll(".week-tab").forEach(tab => tab.addEventListener("click", () => { day = tab.dataset.day; render(); }));
    document.getElementById("classFilter").addEventListener("change", event => { filter = event.target.value; render(); });
    document.getElementById("prevWeek").addEventListener("click", () => { offset--; render(); });
    document.getElementById("nextWeek").addEventListener("click", () => { offset++; render(); });
    document.getElementById("todayBtn").addEventListener("click", () => { offset = 0; day = "Monday"; filter = "all"; document.getElementById("classFilter").value = "all"; render(); });
    loadSchedule();
  }
});

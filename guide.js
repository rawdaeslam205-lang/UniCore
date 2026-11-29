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
  // Campus directory is loaded from the database.
  const grid = document.getElementById("guideGrid");
  if (grid) {
    const search = document.getElementById("guideSearch");
    let category = "all", places = [];
    const modal = document.getElementById("guideModal");
    const close = () => modal.classList.remove("show");
    function render() {
      const q = search.value.trim().toLowerCase();
      const filtered = places.filter(place => (category === "all" || place.category === category) && (place.name + " " + place.description + " " + place.search_terms + " " + place.building + " " + place.location).toLowerCase().includes(q));
      grid.innerHTML = filtered.map((place, index) => `<article class="guide-card" data-category="${place.category}"><div class="guide-card-image ${place.image_class}"><span class="place-type">${place.category === "study" ? "STUDY SPACE" : place.category === "service" ? "STUDENT SERVICES" : "ACADEMIC"}</span><span class="place-number">${String(index + 1).padStart(2,"0")}</span></div><div class="guide-card-content"><div class="guide-card-title"><h3>${place.name}</h3><span>↗</span></div><p>${place.description}</p><div class="place-meta"><span>⌖ ${place.building}</span><span>${place.location}</span></div><button class="details-btn" data-id="${place.id}">View details</button></div></article>`).join("");
      document.getElementById("guideEmpty").hidden = filtered.length > 0;
      grid.querySelectorAll(".details-btn").forEach(button => button.addEventListener("click", () => {
        const place = places.find(item => item.id === Number(button.dataset.id));
        document.getElementById("modalTitle").textContent = place.name;
        document.getElementById("modalSubtitle").textContent = `${place.building} · ${place.location}`;
        document.getElementById("modalBody").textContent = place.details;
        modal.classList.add("show");
      }));
    }
    fetch("/api/guide").then(response => response.json()).then(data => { places = data.places; render(); }).catch(() => { grid.innerHTML = '<p class="form-message error">Could not load campus directory. Start the backend first.</p>'; });
    search.addEventListener("input", render);
    document.getElementById("clearGuideSearch").addEventListener("click", () => { search.value = ""; render(); search.focus(); });
    document.querySelectorAll("[data-guide-filter]").forEach(button => button.addEventListener("click", () => { category = button.dataset.guideFilter; document.querySelectorAll("[data-guide-filter]").forEach(item => item.classList.toggle("active", item === button)); render(); }));
    document.getElementById("closeGuideModal").addEventListener("click", close);
    document.getElementById("modalOkay").addEventListener("click", close);
    modal.addEventListener("click", event => { if (event.target === modal) close(); });
  }
});

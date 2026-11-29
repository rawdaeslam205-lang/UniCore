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
  // Announcements come from the database. Search and category filters use the API.
  const list = document.getElementById("announcementList");
  if (list) {
    const search = document.getElementById("announcementSearch");
    let category = "all";
    async function render() {
      const params = new URLSearchParams({q:search.value.trim(),category});
      try {
        const response = await fetch(`/api/announcements?${params}`);
        const data = await response.json();
        list.innerHTML = data.announcements.map(item => {
          const date = new Date(item.posted_date + "T00:00:00");
          const label = item.category.toUpperCase();
          const dateText = date.toLocaleDateString("en-US", {day:"numeric",month:"short"}).toUpperCase();
          return `<article class="announcement-full" data-category="${item.category}"><div class="announcement-date"><strong>${date.getDate()}</strong><span>${dateText.split(" ")[0]}</span></div><div class="announcement-body"><span class="announcement-type type-${item.category}">${label}</span><h2>${item.title}</h2><p>${item.body}</p><div class="announcement-meta"><span>${item.author}</span><span>·</span><span>${dateText}</span></div></div><span class="announcement-arrow">↗</span></article>`;
        }).join("");
        document.getElementById("announcementEmpty").hidden = data.announcements.length > 0;
      } catch (error) {
        list.innerHTML = '<p class="form-message error">Could not load announcements. Start the backend first.</p>';
      }
    }
    search.addEventListener("input", render);
    document.querySelectorAll("[data-ann-filter]").forEach(button => button.addEventListener("click", () => { category = button.dataset.annFilter; document.querySelectorAll("[data-ann-filter]").forEach(item => item.classList.toggle("active", item === button)); render(); }));
    render();
  }
});

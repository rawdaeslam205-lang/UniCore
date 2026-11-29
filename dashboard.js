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
  // Dashboard greeting, profile, and live clock
  let user = getUser(); fetch("/api/me").then(r => r.ok ? r.json() : null).then(data => { if (data?.user) { user = data.user; localStorage.setItem("unicoreUser", JSON.stringify(user)); const name = user.name || "Student"; const first = name.split(" ")[0]; const welcomeTitle = document.getElementById("welcomeTitle"); if (welcomeTitle) welcomeTitle.textContent = `${new Date().getHours() < 12 ? "Good morning" : new Date().getHours() < 18 ? "Good afternoon" : "Good evening"}, ${first}.`; const shortName = document.getElementById("userNameShort"); if (shortName) shortName.textContent = first; const avatar = document.getElementById("userAvatar"); if (avatar) avatar.textContent = first.charAt(0).toUpperCase(); const p = document.querySelector(".dashboard-welcome > div > p"); if (p) p.textContent = `${user.faculty} · ${user.year} — here's your campus snapshot.`; } }).catch(() => {}); const welcome = document.getElementById("welcomeTitle");
  if (welcome) { const name = user?.name || "Student"; const first = name.split(" ")[0]; const hour = new Date().getHours();
    welcome.textContent = `${hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"}, ${first}.`;
    const shortName = document.getElementById("userNameShort"); if (shortName) shortName.textContent = first;
    const avatar = document.getElementById("userAvatar"); if (avatar) avatar.textContent = first.charAt(0).toUpperCase();
    if (user?.faculty) { const p = document.querySelector(".dashboard-welcome > div > p"); if (p) p.textContent = `${user.faculty} · ${user.year || "Student"} — here's your campus snapshot.`; }
    const date = document.getElementById("currentDate"), time = document.getElementById("currentTime");
    const updateClock = () => { const now = new Date(); if(date) date.textContent = now.toLocaleDateString("en-US",{weekday:"long",month:"short",day:"numeric"}); if(time) time.textContent = now.toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit"}); };
    updateClock(); setInterval(updateClock,60000);
  }
});

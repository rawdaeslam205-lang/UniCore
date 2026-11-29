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
  if (logout) logout.addEventListener("click", () => { if (confirm("Log out of UNICORE?")) { fetch("/api/logout", {method:"POST"}).finally(() => { localStorage.removeItem("unicoreUser"); location.href = "index.html"; }); } });
  const form = document.getElementById("loginForm");
  if (form) form.addEventListener("submit", async event => {
    event.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("loginMessage");
    if (!email.includes("@") || password.length < 4) {
      message.textContent = "Please check your email and password.";
      message.className = "form-message error";
      return;
    }
    message.textContent = "Checking your account…";
    try {
      const response = await fetch("/api/login", {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({email,password})});
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Login failed.");
      localStorage.setItem("unicoreUser", JSON.stringify(data.user));
      message.textContent = "Login successful. Opening your dashboard…";
      message.className = "form-message success";
      location.href = "dashboard.html";
    } catch (error) {
      message.textContent = error.message || "Could not connect to the server. Start the backend first.";
      message.className = "form-message error";
    }
  });
  const forgot = document.getElementById("forgotPassword");
  if (forgot) forgot.addEventListener("click", event => { event.preventDefault(); alert("Password reset is not set up yet. Please contact the project administrator."); });
});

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
  const form = document.getElementById("signupForm");
  if (form) form.addEventListener("submit", async event => {
    event.preventDefault();
    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const faculty = document.getElementById("signupFaculty").value;
    const year = document.getElementById("signupYear").value;
    const password = document.getElementById("signupPassword").value;
    const message = document.getElementById("signupMessage");
    if (name.length < 2 || !email.includes("@") || !faculty || !year || password.length < 6 || !document.getElementById("terms").checked) {
      message.textContent = "Please check the form and complete all required fields.";
      message.className = "form-message error";
      return;
    }
    message.textContent = "Creating your account…";
    try {
      const response = await fetch("/api/signup", {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name,email,faculty,year,password})});
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not create account.");
      localStorage.setItem("unicoreUser", JSON.stringify(data.user));
      message.textContent = "Account created. Opening your dashboard…";
      message.className = "form-message success";
      location.href = "dashboard.html";
    } catch (error) {
      message.textContent = error.message || "Could not connect to the server. Start the backend first.";
      message.className = "form-message error";
    }
  });
});

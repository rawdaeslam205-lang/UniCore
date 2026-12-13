// =========================
// DATE AND TIME
// =========================

const dateElement = document.getElementById("todayDate");
const clockElement = document.getElementById("clock");

function updateDateAndTime() {

    const now = new Date();

    if (dateElement) {
        dateElement.textContent = now.toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric"
        });
    }

    if (clockElement) {
        clockElement.textContent = now.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        });
    }
}

updateDateAndTime();
setInterval(updateDateAndTime, 1000);


// =========================
// MOBILE MENU
// =========================

const menuToggle = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("show");
    });

    const links = navLinks.querySelectorAll("a");

    links.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("show");
        });
    });
}


// =========================
// LOGOUT
// =========================

window.logout = async function () {

    const { error } = await supabase.auth.signOut();

    if (error) {
        alert(error.message);
        return;
    }

    window.location.href = "login.html";
};
// =========================
// LOGIN FORM
// =========================

import { supabase } from "../supabase/supabase.js";

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const loginForm = document.getElementById("loginForm");

// =========================
// SHOW / HIDE PASSWORD
// =========================

togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "Show";
    }

});

// =========================
// LOGIN
// =========================

loginForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = passwordInput.value;

    if (email === "" || password === "") {
        alert("Please fill in all fields.");
        return;
    }

    try {

        // SIGN IN
        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (error) {
            alert(error.message);
            return;
        }

        // CHECK ADMIN ROLE
        const { data: isAdmin, error: adminError } =
            await supabase.rpc("is_admin");

        if (adminError) {
            console.error("Admin check error:", adminError);
            alert("Could not verify account permissions.");
            return;
        }

        alert("Login successful!");

        // REDIRECT BASED ON ROLE
        if (isAdmin === true) {

            window.location.href = "admin-dashboard.html";

        } else {

            window.location.href = "dashboard.html";

        }

    } catch (error) {

        alert("Something went wrong: " + error.message);

    }

});
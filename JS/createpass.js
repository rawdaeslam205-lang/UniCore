import { supabase } from "../supabase/supabase.js";

const form = document.getElementById("updatePasswordForm");

const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

// Show / Hide Password
document.querySelectorAll(".toggle-password").forEach(button => {

    button.addEventListener("click", () => {

        const input = document.getElementById(button.dataset.target);

        if (input.type === "password") {
            input.type = "text";
            button.textContent = "Hide";
        } else {
            input.type = "password";
            button.textContent = "Show";
        }

    });

});

// Update Password
form.addEventListener("submit", async (event) => {

    event.preventDefault();

    if (password.value !== confirmPassword.value) {
        alert("Passwords do not match!");
        return;
    }

    if (password.value.length < 6) {
        alert("Password must be at least 6 characters.");
        return;
    }

    const button = form.querySelector("button[type='submit']");

    button.disabled = true;
    button.textContent = "Updating...";

    try {

        const { data: { session }, error: sessionError } =
            await supabase.auth.getSession();

        if (sessionError || !session) {
            alert("Your reset link is invalid or expired. Please request a new one.");
            return;
        }

        const { error } = await supabase.auth.updateUser({
            password: password.value
        });

        if (error) {
            alert(error.message);
            return;
        }

        alert("Your password has been updated successfully!");

        window.location.href = "login.html";

    } catch (error) {

        alert("Something went wrong. Please try again.");

    } finally {

        button.disabled = false;
        button.textContent = "Update Password";

    }

});
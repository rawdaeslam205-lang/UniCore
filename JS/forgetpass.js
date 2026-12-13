
import { supabase } from "../supabase/supabase.js";

const resetForm = document.getElementById("resetForm");

if (resetForm) {
    resetForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();

        if (!email) {
            alert("Please enter your email address.");
            return;
        }

        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/Pages/createpass.html`
        });

        if (error) {
            alert(error.message);
            return;
        }

        alert("Password reset link has been sent to your email. Please check your inbox.");
    });
}

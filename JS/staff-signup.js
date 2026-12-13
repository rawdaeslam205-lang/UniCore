import { supabase } from "../supabase/supabase.js";

// =========================
// STAFF REGISTRATION
// =========================

const form = document.getElementById("staffSignupForm");
const submitButton = document.querySelector(".staff-signup-button");

form.addEventListener("submit", async function (event) {

    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const staffID = document.getElementById("staffID").value.trim();
    const department = document.getElementById("department").value;
    const position = document.getElementById("position").value;

    // =========================
    // FORM VALIDATION
    // =========================

    if (!fullName || !email || !staffID || !department || !position) {
        alert("Please fill in all fields.");
        return;
    }

    // =========================
    // SUBMIT REQUEST TO SUPABASE
    // =========================

    submitButton.disabled = true;
    submitButton.textContent = "Submitting...";

    try {

        const { error } = await supabase
            .from("staff_requests")
            .insert([
                {
                    full_name: fullName,
                    email: email,
                    staff_id: staffID,
                    department: department,
                    position: position,
                    status: "pending"
                }
            ]);

        if (error) {
            throw error;
        }

        alert(
            "Your registration request has been submitted successfully! Please wait for admin approval."
        );

        form.reset();

    } catch (error) {

        console.error("Staff Registration Error:", error);

        alert("Registration failed: " + error.message);

    } finally {

        submitButton.disabled = false;
        submitButton.textContent = "Submit Registration";

    }

});
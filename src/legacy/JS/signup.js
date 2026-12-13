import { supabase } from "../supabase/supabase.js";


// =========================
// SHOW / HIDE PASSWORD
// =========================

const passwordButtons = document.querySelectorAll(".toggle-password");

passwordButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const targetId = button.dataset.target;
        const input = document.getElementById(targetId);

        if (input.type === "password") {
            input.type = "text";
            button.textContent = "Hide";
        } else {
            input.type = "password";
            button.textContent = "Show";
        }

    });

});


// =========================
// SIGNUP
// =========================

const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", async function (event) {

    event.preventDefault();


    // GET INPUT VALUES

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const studentID = document.getElementById("studentID").value.trim();
    const faculty = document.getElementById("faculty").value;
    const academicYear = document.getElementById("academicYear").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const terms = document.getElementById("terms").checked;


    // =========================
    // VALIDATION
    // =========================

    // Check empty fields

    if (
        fullName === "" ||
        email === "" ||
        studentID === "" ||
        faculty === "" ||
        academicYear === "" ||
        password === "" ||
        confirmPassword === ""
    ) {

        alert("Please fill in all required fields.");
        return;

    }


    // Check password length

    if (password.length < 8) {

        alert("Password must be at least 8 characters.");
        return;

    }


    // Check password matching

    if (password !== confirmPassword) {

        alert("Passwords do not match.");
        return;

    }


    // Check terms

    if (!terms) {

        alert("Please agree to the terms and conditions.");
        return;

    }


    // =========================
    // SUPABASE AUTHENTICATION
    // =========================

    try {

        const { data, error } = await supabase.auth.signUp({

            email: email,
            password: password,

            options: {

                data: {
                    full_name: fullName,
                    student_id: studentID,
                    faculty: faculty,
                    academic_year: academicYear
                }

            }

        });


        // Handle Supabase errors

        if (error) {

            alert(error.message);
            return;

        }


        // =========================
        // SUCCESS MESSAGE
        // =========================

        if (data.session) {

            alert("Your account has been created successfully!");

        } else {

            alert(
                "Account created successfully! Please check your email to confirm your account."
            );

        }

    } catch (error) {

        alert("Something went wrong: " + error.message);

    }

});
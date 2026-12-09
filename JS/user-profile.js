import { supabase } from "../supabase/supabase.js";

// =========================
// GET LOGGED-IN USER
// =========================

const { data: { user }, error } =
    await supabase.auth.getUser();

if (error || !user) {

    window.location.href = "login.html";

} else {

    // Get full name
    const fullName =
        user.user_metadata.full_name || "Student";

    // Get first letter
    const firstLetter =
        fullName.trim().charAt(0).toUpperCase();

    // Navbar elements
    const navbarName =
        document.getElementById("navbarStudentName");

    const avatar =
        document.getElementById("studentAvatar");

    // Display full name beside avatar
    if (navbarName) {
        navbarName.textContent = fullName;
    }

    // Display first letter inside avatar
    if (avatar) {
        avatar.textContent = firstLetter;
    }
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
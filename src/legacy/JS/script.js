import { supabase } from "../supabase/supabase.js";

// HTML ELEMENTS
const searchInput = document.getElementById("search");
const roleSelect = document.getElementById("role");
const deptSelect = document.getElementById("department");
const list = document.getElementById("list");
const count = document.getElementById("count");

let staffMembers = [];


// LOGOUT
window.logout = async function () {
    try {
        const { error } = await supabase.auth.signOut();

        if (error) throw error;

        window.location.href = "login.html";

    } catch (error) {
        console.error("Logout failed:", error);
        alert("Logout failed. Please try again.");
    }
};


// ESCAPE HTML
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}


// GET STAFF IMAGE
function getStaffImage(person) {

    const courses = person.courses.join(" ").toLowerCase();
    const isTA = person.role.toLowerCase() === "ta";

    if (courses.includes("artificial intelligence")) {
        return "../assets/images/courses/artificial-intelligence.svg";
    }

    if (courses.includes("data structures")) {
        return "../assets/images/courses/data-structures.svg";
    }

    if (courses.includes("calculus") || courses.includes("discrete math")) {
        return isTA
            ? "../assets/images/courses/calculus-lab.svg"
            : "../assets/images/courses/calculus.svg";
    }

    if (courses.includes("database")) {
        return isTA
            ? "../assets/images/courses/databases-lab.svg"
            : "../assets/images/courses/databases.svg";
    }

    if (courses.includes("network")) {
        return isTA
            ? "../assets/images/courses/computer-networks-lab.svg"
            : "../assets/images/courses/computer-networks.svg";
    }

    if (courses.includes("programming")) {
        return isTA
            ? "../assets/images/courses/programming-lab.svg"
            : "../assets/images/courses/programming.svg";
    }

    if (courses.includes("oop")) {
        return isTA
            ? "../assets/images/courses/oop-lab.svg"
            : "../assets/images/courses/oop.svg";
    }

    if (courses.includes("software engineering")) {
        return "../assets/images/courses/software-engineering.svg";
    }

    if (courses.includes("web development")) {
        return isTA
            ? "../assets/images/courses/web-development-lab.svg"
            : "../assets/images/courses/web-development.svg";
    }

    return "../assets/images/courses/default.svg";
}


// LOAD STAFF FROM SUPABASE
async function loadStaff() {

    list.innerHTML = "<p>Loading doctors and TAs...</p>";

    try {

        // GET STAFF
        const { data: staff, error: staffError } = await supabase
            .from("staff")
            .select("*")
            .order("id", { ascending: true });

        if (staffError) throw staffError;


        // GET SCHEDULES
        const { data: schedules, error: scheduleError } = await supabase
            .from("schedules")
            .select("instructor_id, course_id");

        if (scheduleError) throw scheduleError;


        // GET COURSES
        const { data: courses, error: coursesError } = await supabase
            .from("courses")
            .select("id, course_name");

        if (coursesError) throw coursesError;


        // CREATE COURSE MAP
        const courseMap = new Map(
            (courses || []).map(course => [
                course.id,
                course.course_name
            ])
        );


        // CONNECT STAFF WITH COURSES
        staffMembers = (staff || []).map(person => {

            const assignedSchedules = (schedules || []).filter(
                item => item.instructor_id === person.id
            );

            const assignedCourses = [
                ...new Set(
                    assignedSchedules
                        .map(item => courseMap.get(item.course_id))
                        .filter(Boolean)
                )
            ];

            return {
                id: person.id,
                name: person.name || "Unknown Name",
                role: person.role || "Staff",
                department: person.department || "Not specified",
                email: person.email || "",
                courses: assignedCourses
            };

        });


        // FILL DEPARTMENT FILTER
        const departments = [
            ...new Set(
                staffMembers
                    .map(person => person.department)
                    .filter(dep => dep !== "Not specified")
            )
        ];

        deptSelect.innerHTML =
            '<option value="all">All Departments</option>';

        departments.forEach(dep => {

            const option = document.createElement("option");

            option.value = dep;
            option.textContent = dep;

            deptSelect.appendChild(option);

        });


        renderStaff();

    } catch (error) {

        console.error("Staff loading error:", error);

        count.textContent = "";

        list.innerHTML = `
            <p class="empty">
                Unable to load Doctors & TAs.
                Please check your connection and try again.
            </p>
        `;

    }
}


// DISPLAY STAFF
function renderStaff() {

    const query = searchInput.value.trim().toLowerCase();
    const selectedRole = roleSelect.value;
    const selectedDepartment = deptSelect.value;


    const filtered = staffMembers.filter(person => {

        const searchableText = (
            person.name + " " +
            person.department + " " +
            person.role + " " +
            person.courses.join(" ")
        ).toLowerCase();

        const matchesSearch = searchableText.includes(query);

        const matchesRole =
            selectedRole === "all" ||
            person.role.toLowerCase() === selectedRole.toLowerCase();

        const matchesDepartment =
            selectedDepartment === "all" ||
            person.department === selectedDepartment;

        return matchesSearch && matchesRole && matchesDepartment;

    });


    // RESULTS COUNT
    count.textContent =
        `${filtered.length} result${filtered.length === 1 ? "" : "s"}`;


    // EMPTY STATE
    if (filtered.length === 0) {

        list.innerHTML = `
            <p class="empty">No matching results found.</p>
        `;

        return;
    }


    // CREATE STAFF CARDS
    list.innerHTML = filtered.map(person => {

        const image = getStaffImage(person);

        const coursesText = person.courses.length
            ? person.courses.map(escapeHTML).join(", ")
            : "No courses assigned";

        const contactButton = person.email
            ? `<a class="btn" href="mailto:${encodeURIComponent(person.email)}">Contact</a>`
            : `<span class="btn">Email unavailable</span>`;

        return `

            <div class="card doctor-card">

                <img
                    src="${image}"
                    alt="${escapeHTML(person.name)}"
                    class="course-img"
                    onerror="this.onerror=null; this.src='../assets/images/courses/default.svg';"
                >

                <span class="badge">
                    ${escapeHTML(person.role)}
                </span>

                <h3>${escapeHTML(person.name)}</h3>

                <p class="dept">
                    ${escapeHTML(person.department)}
                </p>

                <div class="info">

                    <p>
                        <strong>Courses:</strong>
                        ${coursesText}
                    </p>

                    <p>
                        <strong>Email:</strong>
                        ${person.email
                            ? escapeHTML(person.email)
                            : "Not available"}
                    </p>

                </div>

                ${contactButton}

            </div>

        `;

    }).join("");

}


// SEARCH AND FILTERS
searchInput.addEventListener("input", renderStaff);

roleSelect.addEventListener("change", renderStaff);

deptSelect.addEventListener("change", renderStaff);


// INITIAL LOAD
loadStaff();
const fullName = user.user_metadata.full_name || "Student";

const navbarName = document.getElementById("navbarStudentName");

if (navbarName) {
    navbarName.textContent = fullName;
}
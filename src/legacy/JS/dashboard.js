import { supabase } from "../supabase/supabase.js";
// =====================================
// 1. CHECK LOGGED-IN USER
// =====================================

const { data: { user }, error } = await supabase.auth.getUser();

if (error || !user) {
    window.location.href = "login.html";
} else {

    const fullName = user.user_metadata.full_name || "Student";

    const firstName = fullName.trim().split(/\s+/)[0];

    const firstLetter = firstName.charAt(0).toUpperCase();

    const avatar = document.getElementById("studentAvatar");
    const welcomeName = document.getElementById("studentName");
    const navbarName = document.getElementById("navbarStudentName");

    if (avatar) {
        avatar.textContent = firstLetter;
    }

    if (welcomeName) {
        welcomeName.textContent = firstName;
    }

    if (navbarName) {
        navbarName.textContent = fullName;
    }
}
// =====================================
// 2. MOBILE NAVBAR
// =====================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("show");
});

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("show");
    });
});


// =====================================
// 3. LOAD TIMETABLE FROM SUPABASE
// =====================================

const timetableBody = document.getElementById("timetableBody");
const emptyMessage = document.getElementById("emptyMessage");
const classCount = document.getElementById("classCount");

async function loadTimetable() {

    // Get schedules

    const { data: schedules, error: scheduleError } =
        await supabase
            .from("schedules")
            .select("*")
            .order("start_time");

    if (scheduleError) {
        console.error(scheduleError);
        timetableBody.innerHTML =
            `<tr><td colspan="5">Could not load timetable.</td></tr>`;
        return;
    }

    if (!schedules || schedules.length === 0) {
        timetableBody.innerHTML = "";
        emptyMessage.style.display = "block";
        classCount.textContent = "0 Classes";
        return;
    }


    // Get course IDs

    const courseIds = [...new Set(
        schedules.map(item => item.course_id)
    )];

    const { data: courses, error: courseError } =
        await supabase
            .from("courses")
            .select("*")
            .in("id", courseIds);

    if (courseError) {
        console.error(courseError);
        return;
    }


    // Get staff IDs

    const staffIds = [...new Set(
        schedules.map(item => item.instructor_id)
    )];

    const { data: staff, error: staffError } =
        await supabase
            .from("staff")
            .select("*")
            .in("id", staffIds);

    if (staffError) {
        console.error(staffError);
        return;
    }


    // Create lookup maps

    const courseMap = new Map(
        courses.map(course => [course.id, course])
    );

    const staffMap = new Map(
        staff.map(person => [person.id, person])
    );


    // Clear old HTML rows

    timetableBody.innerHTML = "";


    // Create rows dynamically

    schedules.forEach(function (item) {

        const course = courseMap.get(item.course_id);
        const instructor = staffMap.get(item.instructor_id);

        const startTime = item.start_time.substring(0, 5);
        const endTime = item.end_time.substring(0, 5);

        const row = document.createElement("tr");

        row.dataset.day = item.day_of_week;

        row.innerHTML = `
            <td>${startTime} - ${endTime}</td>

            <td>${course ? course.course_name : "Unknown Course"}</td>

            <td>${instructor ? instructor.name : "Unknown Staff"}</td>

            <td>${item.room}</td>

            <td>
                <span class="type ${item.class_type.toLowerCase()}">
                    ${item.class_type}
                </span>
            </td>
        `;

        timetableBody.appendChild(row);

    });


    // Show selected day

    showDay("Monday");

}


// =====================================
// 4. FILTER BY DAY
// =====================================

const dayButtons = document.querySelectorAll(".day-btn");

function showDay(selectedDay) {

    const rows = document.querySelectorAll("#timetableBody tr");

    let visibleClasses = 0;

    rows.forEach(function (row) {

        if (row.dataset.day === selectedDay) {

            row.style.display = "table-row";
            visibleClasses++;

        } else {

            row.style.display = "none";

        }

    });


    emptyMessage.style.display =
        visibleClasses === 0 ? "block" : "none";

    classCount.textContent =
        visibleClasses +
        (visibleClasses === 1 ? " Class" : " Classes");

}


dayButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        dayButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        showDay(this.dataset.day);

    });

});


// =====================================
// 5. LOGOUT
// =====================================

window.logout = async function () {

    const { error } = await supabase.auth.signOut();

    if (error) {
        alert(error.message);
        return;
    }

    window.location.href = "login.html";

};


// =====================================
// 6. START
// =====================================

loadTimetable();
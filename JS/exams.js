import { supabase } from "../supabase/supabase.js";


// =====================================
// ELEMENTS
// =====================================

const examGrid = document.getElementById("examGrid");
const examCount = document.getElementById("examCount");
const examResults = document.getElementById("examResults");

const examSearch = document.getElementById("examSearch");
const examFilters = document.getElementById("examFilters");

const featuredAnnouncement =
    document.getElementById("featuredAnnouncement");

const announcementGrid =
    document.getElementById("announcementGrid");

const announcementCount =
    document.getElementById("announcementCount");


// =====================================
// HELPERS
// =====================================

function escapeHTML(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}


function formatDate(value) {

    if (!value) return "Not specified";

    const date = new Date(`${value}T00:00:00`);

    if (Number.isNaN(date.getTime())) {
        return escapeHTML(value);
    }

    return date.toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}


function formatTime(value) {

    if (!value) return "Not specified";

    const date = new Date(`2000-01-01T${value}`);

    if (Number.isNaN(date.getTime())) {
        return escapeHTML(value);
    }

    return date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit"
    });
}


function getExamStatus(value) {

    if (!value) return "Scheduled";

    const examDate = new Date(`${value}T00:00:00`);

    if (Number.isNaN(examDate.getTime())) return "Scheduled";

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (examDate < today) return "Completed";
    if (examDate.getTime() === today.getTime()) return "Today";

    return "Upcoming";
}


// =====================================
// EXAMS
// =====================================

let allExams = [];
let selectedFilter = "All";


async function loadExams() {

    examGrid.innerHTML = `
        <p class="loading-message">
            Loading examinations...
        </p>
    `;

    const { data: exams, error } = await supabase
        .from("exams")
        .select("*")
        .order("exam_date", { ascending: true });

    if (error) {

        console.error("Exams error:", error);

        examGrid.innerHTML = `
            <p class="error-message">
                Unable to load examinations. Please check Supabase permissions.
            </p>
        `;

        examCount.textContent = "0 Exams";
        examResults.textContent = "Unable to retrieve examinations.";

        return;
    }


    const { data: courses, error: courseError } = await supabase
        .from("courses")
        .select("id, course_name, course_code");

    if (courseError) {
        console.error("Courses error:", courseError);
    }


    allExams = (exams || []).map(exam => {

        const course = (courses || []).find(
            item => String(item.id) === String(exam.course_id)
        );

        return {
            ...exam,
            courseName: course?.course_name || "Unknown Course",
            courseCode: course?.course_code || "N/A"
        };

    });

    filterExams();
}


// =====================================
// RENDER EXAM CARDS
// =====================================

function renderExams(exams) {

    examCount.textContent = `${exams.length} Exams`;
    examResults.textContent =
        `Showing ${exams.length} of ${allExams.length} examinations`;

    if (!exams.length) {

        examGrid.innerHTML = `
            <p class="empty-message">
                No examinations found.
            </p>
        `;

        return;
    }


    examGrid.innerHTML = exams.map(exam => {

        const type = String(exam.exam_type || "Exam");
        const badgeClass =
            type.toLowerCase() === "final" ? "final" : "midterm";

        const status = getExamStatus(exam.exam_date);

        return `

            <article class="exam-card">

                <div class="exam-card-top">

                    <span class="exam-type ${badgeClass}">
                        ${escapeHTML(type)}
                    </span>

                    <span class="exam-status">
                        ${status}
                    </span>

                </div>


                <div class="exam-course">

                    <h3>${escapeHTML(exam.courseName)}</h3>

                    <span>
                        Course Code: ${escapeHTML(exam.courseCode)}
                    </span>

                </div>


                <div class="exam-divider"></div>


                <div class="exam-details">

                    <div class="detail-item">
                        <span>EXAM DATE</span>
                        <strong>${formatDate(exam.exam_date)}</strong>
                    </div>

                    <div class="detail-item">
                        <span>EXAM TIME</span>
                        <strong>
                            ${formatTime(exam.start_time)}
                            - ${formatTime(exam.end_time)}
                        </strong>
                    </div>

                    <div class="detail-item">
                        <span>LOCATION</span>
                        <strong>${escapeHTML(exam.location || "Not specified")}</strong>
                    </div>

                    <div class="detail-item">
                        <span>EXAM TYPE</span>
                        <strong>${escapeHTML(type)}</strong>
                    </div>

                </div>

            </article>

        `;

    }).join("");

}


// =====================================
// EXAM SEARCH AND FILTER
// =====================================

function filterExams() {

    const searchValue =
        examSearch.value.toLowerCase().trim();

    const filtered = allExams.filter(exam => {

        const matchesSearch =
            String(exam.courseName).toLowerCase().includes(searchValue) ||
            String(exam.courseCode).toLowerCase().includes(searchValue);

        const matchesType =
            selectedFilter === "All" ||
            String(exam.exam_type).toLowerCase() ===
            selectedFilter.toLowerCase();

        return matchesSearch && matchesType;

    });

    renderExams(filtered);
}


examSearch.addEventListener("input", filterExams);


examFilters.addEventListener("click", event => {

    const button = event.target.closest(".filter-btn");

    if (!button) return;

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    selectedFilter = button.dataset.filter;

    filterExams();

});


// =====================================
// ANNOUNCEMENTS
// =====================================

function getAnnouncementData(item) {

    return {

        title:
            item.title ||
            item.announcement_title ||
            item.name ||
            "University Announcement",

        description:
            item.content ||
            item.description ||
            item.message ||
            item.body ||
            "",

        category:
            item.category ||
            item.type ||
            "General",

        date:
            item.created_at ||
            item.date ||
            item.announcement_date ||
            null

    };

}


async function loadAnnouncements() {

    featuredAnnouncement.innerHTML = `
        <p class="loading-message">
            Loading announcements...
        </p>
    `;

    const { data, error } = await supabase
        .from("announcements")
        .select("*");

    if (error) {

        console.error("Announcements error:", error);

        featuredAnnouncement.innerHTML = "";

        announcementGrid.innerHTML = `
            <p class="error-message">
                Unable to load announcements. Please check your table permissions and columns.
            </p>
        `;

        announcementCount.textContent = "0 Updates";

        return;
    }


    const announcements = (data || [])
        .map(item => ({
            ...item,
            ...getAnnouncementData(item)
        }))
        .sort((a, b) => {
            return new Date(b.date || 0) - new Date(a.date || 0);
        });


    announcementCount.textContent =
        `${announcements.length} Updates`;


    if (!announcements.length) {

        featuredAnnouncement.innerHTML = "";

        announcementGrid.innerHTML = `
            <p class="empty-message">
                No announcements are available yet.
            </p>
        `;

        return;
    }


    // FEATURED ANNOUNCEMENT

    const featured = announcements[0];

    featuredAnnouncement.innerHTML = `

        <article class="featured-card">

            <span class="featured-label">
                LATEST ANNOUNCEMENT
            </span>

            <h3>${escapeHTML(featured.title)}</h3>

            <p>${escapeHTML(featured.description)}</p>

            <div class="featured-meta">

                <span>${formatDate(featured.date)}</span>

                <span>${escapeHTML(featured.category)}</span>

            </div>

        </article>

    `;


    // OTHER ANNOUNCEMENTS

    const remaining = announcements.slice(1);

    if (!remaining.length) {

        announcementGrid.innerHTML = "";

        return;
    }


    announcementGrid.innerHTML = remaining.map(item => `

        <article class="announcement-card">

            <span class="announcement-category">
                ${escapeHTML(item.category)}
            </span>

            <h3>${escapeHTML(item.title)}</h3>

            <p>${escapeHTML(item.description)}</p>

            <div class="announcement-card-footer">

                <span class="announcement-date">
                    ${formatDate(item.date)}
                </span>

                <span class="announcement-category">
                    ${escapeHTML(item.category)}
                </span>

            </div>

        </article>

    `).join("");

}


// =====================================
// MOBILE NAVIGATION
// =====================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn?.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});


// =====================================
// LOGOUT
// =====================================

window.logout = async function () {

    const confirmed = confirm("Are you sure you want to log out?");

    if (!confirmed) return;

    const { error } = await supabase.auth.signOut();

    if (error) {

        console.error(error);
        alert("Unable to log out. Please try again.");

        return;
    }

    window.location.href = "login.html";

};


// =====================================
// INITIALIZE PAGE
// =====================================

async function initPage() {

    await Promise.all([
        loadExams(),
        loadAnnouncements()
    ]);

}

initPage();
function scrollToAnnouncements() {
    const target = document.getElementById("announcements");

    if (target) {
        const position =
            target.getBoundingClientRect().top + window.scrollY - 100;

        window.scrollTo({
            top: position,
            behavior: "smooth"
        });
    }
}

if (window.location.hash === "#announcements") {
    window.addEventListener("load", () => {
        setTimeout(scrollToAnnouncements, 500);
    });
}
const fullName = user.user_metadata.full_name || "Student";

const navbarName = document.getElementById("navbarStudentName");

if (navbarName) {
    navbarName.textContent = fullName;
}
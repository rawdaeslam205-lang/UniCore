/* =================================
   SCHEDULE DATA
   Edit this file to update the
   schedule. No other changes needed.
   Course and staff names match the
   team Doctors page exactly.
================================= */

/* Days shown in the week view, in order */
window.SCHEDULE_DAYS = [
    "Saturday",
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday"
];

/*
 * type: "lecture" | "section" | "lab"
 * start / end: 24-hour format "HH:MM"
 */
window.SCHEDULE_EVENTS = [
    {
        id: 1,
        courseCode: "SE301",
        courseName: "Software Engineering",
        type: "lecture",
        day: "Saturday",
        start: "10:00",
        end: "11:30",
        room: "Hall B2",
        doctor: "Dr. Amira Muhammad"
    },
    {
        id: 2,
        courseCode: "CS201",
        courseName: "Data Structures",
        type: "lecture",
        day: "Sunday",
        start: "09:00",
        end: "10:30",
        room: "Hall A1",
        doctor: "Dr. Noha Yehia"
    },
    {
        id: 3,
        courseCode: "CS101",
        courseName: "Programming 1",
        type: "lab",
        day: "Sunday",
        start: "11:00",
        end: "13:00",
        room: "Computer Lab 2",
        doctor: "Eng. Omar Tarek"
    },
    {
        id: 4,
        courseCode: "MA101",
        courseName: "Calculus",
        type: "lecture",
        day: "Monday",
        start: "10:00",
        end: "11:30",
        room: "Hall C1",
        doctor: "Dr. Muhammad Youssef"
    },
    {
        id: 5,
        courseCode: "IS221",
        courseName: "Databases",
        type: "lab",
        day: "Monday",
        start: "12:00",
        end: "14:00",
        room: "Computer Lab 1",
        doctor: "Eng. Sara Mahmoud"
    },
    {
        id: 6,
        courseCode: "CS310",
        courseName: "Artificial Intelligence",
        type: "lecture",
        day: "Tuesday",
        start: "09:00",
        end: "10:30",
        room: "Hall A3",
        doctor: "Dr. Ahmed Hagag"
    },
    {
        id: 7,
        courseCode: "CS102",
        courseName: "OOP",
        type: "lab",
        day: "Tuesday",
        start: "11:00",
        end: "13:00",
        room: "Computer Lab 3",
        doctor: "Eng. Karim Mostafa"
    },
    {
        id: 8,
        courseCode: "IT240",
        courseName: "Computer Networks",
        type: "lecture",
        day: "Wednesday",
        start: "10:00",
        end: "11:30",
        room: "Hall B1",
        doctor: "Dr. Doaa Saleh"
    },
    {
        id: 9,
        courseCode: "MA101",
        courseName: "Calculus",
        type: "section",
        day: "Wednesday",
        start: "12:00",
        end: "13:30",
        room: "Room 405",
        doctor: "Eng. Rawan Ramadan"
    },
    {
        id: 10,
        courseCode: "IS221",
        courseName: "Databases",
        type: "lecture",
        day: "Thursday",
        start: "09:00",
        end: "10:30",
        room: "Hall A2",
        doctor: "Dr. Ghada Muhammad"
    },
    {
        id: 11,
        courseCode: "IT150",
        courseName: "Web Development",
        type: "lab",
        day: "Thursday",
        start: "11:00",
        end: "13:00",
        room: "Computer Lab 1",
        doctor: "Eng. Nourhan Walid"
    }
];

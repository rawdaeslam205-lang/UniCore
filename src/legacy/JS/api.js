/* =================================
   API SERVICE - SUPABASE
================================= */

export const ApiService = {

    async getSchedule() {

        try {
            // Connect to Supabase
            const { supabase } = await import("../supabase/supabase.js");

            // Get schedules
            const { data: schedules, error: scheduleError } =
                await supabase
                    .from("schedules")
                    .select("*")
                    .order("start_time");

            if (scheduleError) throw scheduleError;

            if (!schedules || schedules.length === 0) {
                return [];
            }

            // Get unique course IDs
            const courseIds = [
                ...new Set(schedules.map(item => item.course_id))
            ];

            // Get unique instructor IDs
            const instructorIds = [
                ...new Set(
                    schedules
                        .map(item => item.instructor_id)
                        .filter(id => id !== null)
                )
            ];

            // Fetch courses
            const { data: courses, error: coursesError } =
                await supabase
                    .from("courses")
                    .select("*")
                    .in("id", courseIds);

            if (coursesError) throw coursesError;

            // Fetch staff
            let staff = [];

            if (instructorIds.length > 0) {
                const { data, error } = await supabase
                    .from("staff")
                    .select("*")
                    .in("id", instructorIds);

                if (error) throw error;

                staff = data || [];
            }

            // Create lookup maps
            const courseMap = new Map(
                (courses || []).map(course => [course.id, course])
            );

            const staffMap = new Map(
                staff.map(person => [person.id, person])
            );

            // Convert database records to page format
            return schedules.map(item => {

                const course = courseMap.get(item.course_id);
                const instructor = staffMap.get(item.instructor_id);

                const rawType = (item.class_type || "lecture").toLowerCase();

                let type = "lecture";

                if (rawType.includes("lab")) {
                    type = "lab";
                } else if (rawType.includes("section")) {
                    type = "section";
                }

                return {
                    id: item.id,

                    courseCode: course?.course_code || "N/A",
                    courseName: course?.course_name || "Unknown Course",

                    type: type,

                    day: item.day_of_week,

                    start: (item.start_time || "").substring(0, 5),
                    end: (item.end_time || "").substring(0, 5),

                    room: item.room || "Not assigned",

                    doctor: instructor?.name || "Not assigned"
                };
            });

        } catch (error) {

            console.error("Schedule loading error:", error);

            throw error;
        }
    },

    async getScheduleByDay(day) {

        const events = await this.getSchedule();

        return events.filter(event => event.day === day);
    }
};
window.ApiService = ApiService;

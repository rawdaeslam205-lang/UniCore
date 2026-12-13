import { supabase } from "../supabase/supabase.js";

// LOGOUT
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
        const { error } = await supabase.auth.signOut();

        if (error) {
            console.error("Logout failed:", error.message);
            alert("Logout failed. Please try again.");
            return;
        }

        window.location.href = "login.html";
    });
}


// MAIN
document.addEventListener("DOMContentLoaded", async () => {

    const searchInput = document.getElementById("searchInput");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const cardsGrid = document.getElementById("cardsGrid");
    const resultsCount = document.getElementById("resultsCount");

    let locations = [];
    let activeType = "All";
    let searchQuery = "";


    // LOAD LOCATIONS FROM SUPABASE
    async function loadLocations() {

        cardsGrid.innerHTML = "<p>Loading campus locations...</p>";

        try {
            const { data, error } = await supabase
                .from("campus_locations")
                .select("*")
                .order("id", { ascending: true });

            if (error) throw error;

            locations = (data || []).map(place => {

                const name = (place.location_name || "").toLowerCase();

                let type = "Facility";

                if (name.includes("lecture hall")) {
                    type = "Lecture Hall";
                } else if (name.includes("lab")) {
                    type = "Lab";
                }

                return {
                    name: place.location_name || "Unnamed Location",
                    building: place.building_name || "Building not specified",
                    floor: place.floor || "Floor not specified",
                    type: type,
                    directions: place.description || "No directions available.",
                    mapImage: place.map_image_url
                };
            });

            renderCards();

        } catch (error) {
            console.error("College Guide loading error:", error);

            resultsCount.textContent = "";

            cardsGrid.innerHTML = `
                <div class="empty-state">
                    Unable to load campus locations.
                    Please check your connection and try again.
                </div>
            `;
        }
    }


    // DISPLAY CARDS
    function renderCards() {

        const query = searchQuery.trim().toLowerCase();

        const filtered = locations.filter(place => {

            const matchesType =
                activeType === "All" || place.type === activeType;

            const matchesQuery =
                place.name.toLowerCase().includes(query) ||
                place.building.toLowerCase().includes(query) ||
                place.floor.toLowerCase().includes(query) ||
                place.type.toLowerCase().includes(query) ||
                place.directions.toLowerCase().includes(query);

            return matchesType && matchesQuery;
        });


        // RESULTS COUNT
        resultsCount.textContent =
            `Showing ${filtered.length} of ${locations.length} campus locations`;


        // EMPTY STATE
        if (filtered.length === 0) {
            cardsGrid.innerHTML = `
                <div class="empty-state">
                    No matching locations found.
                    Try another keyword or switch the filter.
                </div>
            `;
            return;
        }


        // CREATE CARDS
        cardsGrid.innerHTML = filtered.map(place => `

            <article class="card place-card">

                <span class="badge place-type">
                    ${place.type}
                </span>

                <h2 class="place-name">
                    ${place.name}
                </h2>

                <p class="place-meta">
                    ${place.building} • ${place.floor}
                </p>

                <p class="place-directions">
                    ${place.directions}
                </p>

                ${
                    place.mapImage
                    ? `<img src="${place.mapImage}" alt="Map of ${place.name}" style="max-width:100%; margin-top:12px; border-radius:8px;">`
                    : ""
                }

            </article>

        `).join("");
    }


    // SEARCH
    searchInput.addEventListener("input", event => {
        searchQuery = event.target.value;
        renderCards();
    });


    // FILTER BUTTONS
    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            activeType = button.dataset.type;

            renderCards();
        });
    });


    // INITIAL LOAD
    await loadLocations();

});
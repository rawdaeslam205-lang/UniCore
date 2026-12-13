import { supabase } from "../supabase/supabase.js";

// =========================
// ELEMENTS
// =========================

const requestsTable = document.getElementById("requestsTable");

const totalRequests = document.getElementById("totalRequests");
const pendingRequests = document.getElementById("pendingRequests");
const approvedRequests = document.getElementById("approvedRequests");
const rejectedRequests = document.getElementById("rejectedRequests");

const refreshBtn = document.getElementById("refreshBtn");
const logoutBtn = document.getElementById("logoutBtn");

let allRequests = [];
let currentFilter = "all";


// =========================
// LOAD REQUESTS
// =========================

async function loadRequests() {

    requestsTable.innerHTML = `
        <tr>
            <td colspan="7" class="empty-message">
                Loading requests...
            </td>
        </tr>
    `;

    const { data, error } = await supabase
        .from("staff_requests")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {

        console.error(error);

        requestsTable.innerHTML = `
            <tr>
                <td colspan="7" class="empty-message">
                    Could not load requests. Check your admin permissions.
                </td>
            </tr>
        `;

        return;
    }

    allRequests = data || [];

    updateStatistics();
    displayRequests();

}


// =========================
// UPDATE STATISTICS
// =========================

function updateStatistics() {

    totalRequests.textContent = allRequests.length;

    pendingRequests.textContent =
        allRequests.filter(r => r.status === "pending").length;

    approvedRequests.textContent =
        allRequests.filter(r => r.status === "approved").length;

    rejectedRequests.textContent =
        allRequests.filter(r => r.status === "rejected").length;

}


// =========================
// DISPLAY REQUESTS
// =========================

function displayRequests() {

    let filteredRequests = allRequests;

    if (currentFilter !== "all") {

        filteredRequests = allRequests.filter(
            request => request.status === currentFilter
        );

    }

    if (filteredRequests.length === 0) {

        requestsTable.innerHTML = `
            <tr>
                <td colspan="7" class="empty-message">
                    No requests found.
                </td>
            </tr>
        `;

        return;
    }

    requestsTable.innerHTML = "";

    filteredRequests.forEach(request => {

        const row = document.createElement("tr");

        const values = [
            request.full_name,
            request.email,
            request.staff_id,
            request.department,
            request.position
        ];

        values.forEach(value => {

            const cell = document.createElement("td");
            cell.textContent = value || "-";
            row.appendChild(cell);

        });

        // STATUS

        const statusCell = document.createElement("td");

        const status = document.createElement("span");

        status.className = `status ${request.status}`;
        status.textContent = request.status;

        statusCell.appendChild(status);
        row.appendChild(statusCell);


        // ACTIONS

        const actionCell = document.createElement("td");

        if (request.status === "pending") {

            const buttons = document.createElement("div");
            buttons.className = "action-buttons";

            const approveButton = document.createElement("button");
            approveButton.className = "approve-btn";
            approveButton.textContent = "Approve";

            approveButton.addEventListener("click", () => {
                updateRequest(request.id, "approved");
            });

            const rejectButton = document.createElement("button");
            rejectButton.className = "reject-btn";
            rejectButton.textContent = "Reject";

            rejectButton.addEventListener("click", () => {
                updateRequest(request.id, "rejected");
            });

            buttons.append(approveButton, rejectButton);

            actionCell.appendChild(buttons);

        } else {

            actionCell.textContent = "-";

        }

        row.appendChild(actionCell);

        requestsTable.appendChild(row);

    });

}


// =========================
// APPROVE / REJECT REQUEST
// =========================

async function updateRequest(id, newStatus) {

    const confirmed = confirm(
        `Are you sure you want to ${newStatus} this request?`
    );

    if (!confirmed) return;

    const { error } = await supabase
        .from("staff_requests")
        .update({ status: newStatus })
        .eq("id", id)
        .eq("status", "pending");

    if (error) {

        console.error(error);

        alert("Could not update request: " + error.message);

        return;
    }

    alert(`Request ${newStatus} successfully!`);

    await loadRequests();

}


// =========================
// FILTER BUTTONS
// =========================

document.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        displayRequests();

    });

});


// =========================
// REFRESH
// =========================

refreshBtn.addEventListener("click", loadRequests);


// =========================
// LOGOUT
// =========================

logoutBtn.addEventListener("click", async () => {

    const confirmed = confirm("Are you sure you want to logout?");

    if (!confirmed) return;

    const { error } = await supabase.auth.signOut();

    if (error) {
        alert(error.message);
        return;
    }

    window.location.href = "login.html";

});


// =========================
// INITIALIZE
// =========================

loadRequests();
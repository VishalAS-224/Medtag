console.log("JS file connected!");

/* =============================
   TOAST NOTIFICATIONS
============================= */
let toastTimeout;

function showToast(message, type = "success") {
    let toast = document.getElementById("toast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast";
        toast.className = "toast";
        document.body.appendChild(toast);
    }

    toast.className = "toast " + type;
    toast.innerText = message;

    clearTimeout(toastTimeout);
    toast.classList.add("show");

    toastTimeout = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

/* =============================
   SIDEBAR TOGGLE
============================= */
const toggleBtn = document.getElementById("toggleBtn");

if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("collapsed");
        console.log("Sidebar toggled");
    });
}

/* =============================
   LOGIN REDIRECT
============================= */
const loginBtn = document.getElementById("loginBtn");

if (loginBtn) {
    loginBtn.addEventListener("click", () => {
        console.log("Login clicked");
        window.location.href = "index.html";
    });
}

/* =============================
   ADD DRUG FORM HANDLER
============================= */
const submitDrug = document.getElementById("submitDrug");

if (submitDrug) {
    submitDrug.addEventListener("click", () => {
        const name = document.getElementById("drugName").value;
        const id = document.getElementById("drugID").value;
        const batch = document.getElementById("batchNo").value;
        const expiry = document.getElementById("expiry").value;
        const status = document.getElementById("status").value;

        if (!name || !id || !batch || !expiry) {
            showToast("Please fill all drug fields", "error");
            return;
        }

        document.getElementById("drugMessage").innerText =
            `Drug "${name}" (ID: ${id}) added successfully!`;
        showToast("Drug added successfully!", "success");

        console.log("Drug Added:", { name, id, batch, expiry, status });
    });
}

/* =============================
   ADD PHARMACIST FORM HANDLER
============================= */
const submitPharmacist = document.getElementById("submitPharmacist");

if (submitPharmacist) {
    submitPharmacist.addEventListener("click", () => {

        const name = document.getElementById("pharmName").value;
        const id = document.getElementById("pharmID").value;
        const phone = document.getElementById("pharmPhone").value;
        const status = document.getElementById("pharmStatus").value;

        if (!name || !id || !phone) {
            showToast("Please fill all pharmacist fields", "error");
            return;
        }

        document.getElementById("pharmMessage").innerText =
            `Pharmacist "${name}" (ID: ${id}) added successfully!`;
        showToast("Pharmacist added successfully!", "success");

        console.log("Pharmacist Added:", { name, id, phone, status });
    });
}

/* =============================
   DASHBOARD CHARTS
============================= */
const verificationChart = document.getElementById("verificationChart");
const dailyChart = document.getElementById("dailyChart");

// BAR CHART
if (verificationChart) {
    new Chart(verificationChart, {
        type: "bar",
        data: {
            labels: ["Success", "Failed"],
            datasets: [
                {
                    label: "Success",
                    data: [110, 0],
                    backgroundColor: "#1e3a8a",
                    borderRadius: 8
                },
                {
                    label: "Failed",
                    data: [0, 10],
                    backgroundColor: "#ef4444",
                    borderRadius: 8
                }
            ]
        },
        options: {
            scales: { y: { beginAtZero: true } }
        }
    });
}

// LINE CHART
if (dailyChart) {
    new Chart(dailyChart, {
        type: "line",
        data: {
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            datasets: [{
                label: "Scans Per Day",
                data: [20, 18, 25, 30, 28, 15, 12],
                borderColor: "#1e3a8a",
                backgroundColor: "rgba(30,58,138,0.3)",
                tension: 0.3,
                fill: true
            }]
        }
    });
}

/* =============================
   DARK MODE
============================= */
const darkBtn = document.getElementById("darkModeBtn");

if (darkBtn) {
    if (localStorage.getItem("darkMode") === "enabled") {
        document.body.classList.add("dark");
    }

    darkBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            localStorage.setItem("darkMode", "enabled");
        } else {
            localStorage.removeItem("darkMode");
        }
    });
}

/* =============================
   NOTIFICATION PANEL
============================= */
const notifyBtn = document.getElementById("notifyBtn");
const notifyPanel = document.getElementById("notifyPanel");

if (notifyBtn && notifyPanel) {
    notifyBtn.addEventListener("click", () => {
        notifyPanel.style.display =
            notifyPanel.style.display === "block" ? "none" : "block";
    });

    window.addEventListener("click", (e) => {
        if (e.target !== notifyBtn && !notifyPanel.contains(e.target)) {
            notifyPanel.style.display = "none";
        }
    });
}

/* =============================
   MODAL POPUP
============================= */
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.querySelector(".close-modal");

function openModal(title, message) {
    if (!modal || !modalTitle || !modalBody) return;
    modalTitle.innerText = title;
    modalBody.innerText = message;
    modal.style.display = "block";
}

if (closeModalBtn && modal) {
    closeModalBtn.onclick = () => {
        modal.style.display = "none";
    };

    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });
}

/* =============================
   SETTINGS SAVE HANDLER
============================= */
const saveSettings = document.getElementById("saveSettings");

if (saveSettings) {
    saveSettings.addEventListener("click", () => {
        const name = document.getElementById("profileName").value;
        const email = document.getElementById("profileEmail").value;
        const pwd = document.getElementById("newPassword").value;
        console.log("Settings Saved:", { name, email, pwd });
        showToast("Profile settings saved!", "success");
    });
}

/* =============================
   POLICY SAVE HANDLER
============================= */
const savePolicy = document.getElementById("savePolicy");

if (savePolicy) {
    savePolicy.addEventListener("click", () => {
        const tokenExpiry = document.getElementById("tokenExpiry").value;
        const maxFails = document.getElementById("maxFails").value;
        const network = document.getElementById("networkSelect").value;

        console.log("Policy Saved:", {
            tokenExpiry,
            maxFails,
            network
        });

        showToast("Verification policy saved!", "success");
    });
}

/* =============================
   TABLE SEARCH (LOCAL)
============================= */
function enableTableSearch(tableId, inputId) {
    const input = document.getElementById(inputId);
    const table = document.getElementById(tableId);

    if (!input || !table) return;

    const savedQuery = localStorage.getItem("globalSearchQuery");
    if (savedQuery) {
        input.value = savedQuery;
        localStorage.removeItem("globalSearchQuery");
    }

    const filterRows = () => {
        const filter = input.value.toLowerCase();
        const rows = table.getElementsByTagName("tr");

        for (let i = 1; i < rows.length; i++) {
            const rowText = rows[i].innerText.toLowerCase();
            rows[i].style.display = rowText.includes(filter) ? "" : "none";
        }
    };

    input.addEventListener("keyup", filterRows);

    if (input.value.trim() !== "") {
        filterRows();
    }
}

enableTableSearch("logsTable", "logsSearch");
enableTableSearch("inventoryTable", "inventorySearch");
enableTableSearch("pharmaTable", "pharmaSearch");
enableTableSearch("ledgerTable", "ledgerSearch");

/* =============================
   STATUS FILTER CHIPS
============================= */
function setupStatusFilter(tableId, filterContainerId, statusColumnIndex, type) {
    const container = document.getElementById(filterContainerId);
    const table = document.getElementById(tableId);
    if (!container || !table) return;

    const chips = container.querySelectorAll(".filter-chip");
    const rows = table.getElementsByTagName("tr");

    chips.forEach(chip => {
        chip.addEventListener("click", () => {
            chips.forEach(c => c.classList.remove("active"));
            chip.classList.add("active");

            const filter = chip.dataset.filter;

            for (let i = 1; i < rows.length; i++) {
                const cell = rows[i].getElementsByTagName("td")[statusColumnIndex];
                if (!cell) continue;
                const text = cell.innerText.toLowerCase();
                let match = true;

                if (filter === "all") {
                    match = true;
                } else if (type === "log" || type === "ledger") {
                    if (filter === "success") match = text.includes("success");
                    else if (filter === "failed") match = text.includes("fail");
                    else if (filter === "suspicious") match = text.includes("suspicious");
                } else if (type === "inventory") {
                    if (filter === "valid") match = text.includes("valid");
                    else if (filter === "expiring") match = text.includes("expiring");
                    else if (filter === "expired") match = text.includes("expired");
                } else if (type === "pharma") {
                    if (filter === "active") match = text.includes("active");
                    else if (filter === "blocked") match = text.includes("blocked");
                }

                rows[i].style.display = match ? "" : "none";
            }
        });
    });
}

setupStatusFilter("logsTable", "logsFilter", 3, "log");
setupStatusFilter("inventoryTable", "inventoryFilter", 4, "inventory");
setupStatusFilter("pharmaTable", "pharmaFilter", 2, "pharma");
setupStatusFilter("ledgerTable", "ledgerFilter", 5, "ledger");

/* =============================
   GLOBAL SEARCH (ACROSS PAGES)
============================= */
const globalSearch = document.getElementById("globalSearch");

function handleGlobalSearch() {
    if (!globalSearch) return;
    const q = globalSearch.value.trim().toLowerCase();
    if (!q) return;

    localStorage.setItem("globalSearchQuery", q);

    let target = "logs.html";

    if (q.startsWith("tx") || q.includes("log")) {
        target = "logs.html";
    } else if (
        q.includes("lev") || q.includes("dolo") ||
        q.includes("drug") || q.includes("batch")
    ) {
        target = "inventory.html";
    } else if (
        q.includes("pha") || q.includes("pharma") ||
        q.includes("raj") || q.includes("kavya") || q.includes("arjun")
    ) {
        target = "pharmacists.html";
    } else if (
        q.includes("hash") || q.includes("block") ||
        q.includes("ledger") || q.includes("tx")
    ) {
        target = "ledger.html";
    }

    window.location.href = target;
}

if (globalSearch) {
    globalSearch.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            handleGlobalSearch();
        }
    });
}

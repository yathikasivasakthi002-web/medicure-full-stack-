
/* MediConnect Frontend Demo
   Sample data only - no backend connected.
*/

// Navigation

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    const selectedLink = document.querySelector(
        `[data-page="${pageId}"]`
    );

    if (selectedLink) {
        selectedLink.classList.add("active");
    }

    const titles = {
        dashboard: "Dashboard",
        family: "My Family",
        records: "Medical Records",
        appointments: "Appointments",
        medicines: "Medicine Tracker",
        alerts: "Health Alerts"
    };

    document.getElementById("pageTitle").textContent =
        titles[pageId] || "MediConnect";
}

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        showPage(link.dataset.page);
    });
});


// Family members

let familyMembers = [
    {
        name: "Yathika",
        relation: "You · Family Admin",
        initials: "YS",
        color: "blue"
    },
    {
        name: "Mother",
        relation: "Family Member",
        initials: "M",
        color: "pink"
    },
    {
        name: "Father",
        relation: "Family Member",
        initials: "F",
        color: "green"
    },
    {
        name: "Brother",
        relation: "Family Member",
        initials: "B",
        color: "purple"
    }
];

function renderFamily() {
    const container = document.getElementById("familyCards");

    container.innerHTML = familyMembers.map((member, index) => `
        <div class="family-card">
            <div class="member-avatar ${member.color}">
                ${member.initials}
            </div>

            <h3>${member.name}</h3>
            <p>${member.relation}</p>

            <span class="status healthy">
                Connected
            </span>

            <br>

            <button class="secondary-btn"
                onclick="viewFamilyMember(${index})">
                View Health Profile
            </button>
        </div>
    `).join("");
}

function addFamilyMember() {
    const name = prompt("Enter family member name:");

    if (!name || !name.trim()) {
        return;
    }

    const member = {
        name: name.trim(),
        relation: "Family Member",
        initials: name.trim().charAt(0).toUpperCase(),
        color: "blue"
    };

    familyMembers.push(member);

    renderFamily();

    alert(name + " added to the demo family list!");
}

function viewFamilyMember(index) {
    const member = familyMembers[index];

    alert(
        "Family Member: " + member.name +
        "\n\nMedical records and health details " +
        "will be displayed here."
    );
}


// Medical records

let medicalRecords = [
    {
        name: "Blood Test Report",
        person: "Mother",
        date: "15 Nov 2026",
        type: "PDF"
    },
    {
        name: "Full Body Checkup",
        person: "Father",
        date: "10 Nov 2026",
        type: "PDF"
    },
    {
        name: "Prescription",
        person: "Yathika",
        date: "05 Nov 2026",
        type: "PDF"
    },
    {
        name: "X-Ray Report",
        person: "Brother",
        date: "02 Nov 2026",
        type: "PDF"
    }
];

function renderRecords(records = medicalRecords) {
    const container = document.getElementById("recordList");

    container.innerHTML = records.map((record, index) => `
        <div class="record-row">
            <span>📄</span>

            <div class="record-info">
                <strong>${record.name}</strong>
                <p>${record.person} · ${record.date}</p>
            </div>

            <button class="text-btn"
                onclick="viewRecord(${index})">
                View
            </button>
        </div>
    `).join("");

    if (records.length === 0) {
        container.innerHTML = "<p>No reports found.</p>";
    }
}

function filterRecords() {
    const search = document
        .getElementById("recordSearch")
        .value
        .toLowerCase();

    const filtered = medicalRecords.filter(record =>
        record.name.toLowerCase().includes(search) ||
        record.person.toLowerCase().includes(search)
    );

    renderRecords(filtered);
}

function viewRecord(index) {
    const record = medicalRecords[index];

    if (!record) {
        alert("Report details are not available.");
        return;
    }

    alert(
        "Report: " + record.name +
        "\nPatient: " + record.person +
        "\nDate: " + record.date +
        "\n\nThis is sample report information."
    );
}

function uploadReport() {
    const input = document.createElement("input");

    input.type = "file";
    input.accept = ".pdf,.jpg,.jpeg,.png";

    input.onchange = function() {
        const file = input.files[0];

        if (!file) {
            return;
        }

        const person = prompt(
            "Enter the patient name for this report:",
            "Yathika"
        );

        if (!person || !person.trim()) {
            return;
        }

        medicalRecords.unshift({
            name: file.name,
            person: person.trim(),
            date: new Date().toLocaleDateString("en-IN"),
            type: file.type || "File"
        });

        renderRecords();

        alert(
            "Report added to the frontend demo.\n" +
            "It is not permanently saved."
        );
    };

    input.click();
}


// Appointments

let appointments = [
    {
        doctor: "Dr. Priya Sharma",
        specialty: "General Physician",
        patient: "Mother",
        date: "28 Nov 2026",
        time: "10:30 AM"
    },
    {
        doctor: "Dr. Arun Kumar",
        specialty: "Cardiologist",
        patient: "Father",
        date: "30 Nov 2026",
        time: "04:00 PM"
    }
];

function renderAppointments() {
    const container = document.getElementById("appointmentList");

    container.innerHTML = appointments.map((appointment, index) => `
        <div class="appointment">
            <div class="date-box">
                <strong>${index + 28}</strong>
                <small>NOV</small>
            </div>

            <div class="appointment-info">
                <strong>${appointment.doctor}</strong>
                <p>${appointment.specialty} · ${appointment.patient}</p>
                <small>${appointment.date} · ${appointment.time}</small>
            </div>

            <button class="text-btn"
                onclick="cancelAppointment(${index})">
                Cancel
            </button>
        </div>
    `).join("");

    if (appointments.length === 0) {
        container.innerHTML = "<p>No appointments available.</p>";
    }
}

function bookAppointment() {
    const patient = prompt("Enter patient name:");

    if (!patient || !patient.trim()) {
        return;
    }

    const doctor = prompt(
        "Enter doctor name:",
        "Dr. New Doctor"
    );

    if (!doctor || !doctor.trim()) {
        return;
    }

    const date = prompt(
        "Enter appointment date:",
        "05 Dec 2026"
    );

    if (!date || !date.trim()) {
        return;
    }

    appointments.push({
        doctor: doctor.trim(),
        specialty: "General Physician",
        patient: patient.trim(),
        date: date.trim(),
        time: "10:00 AM"
    });

    renderAppointments();

    alert("Appointment added to the demo!");
}

function cancelAppointment(index) {
    const confirmCancel = confirm(
        "Do you want to cancel this appointment?"
    );

    if (confirmCancel) {
        appointments.splice(index, 1);
        renderAppointments();
    }
}


// Medicine tracker

let medicines = [
    {
        name: "Medicine A",
        person: "Father",
        time: "08:00 AM",
        status: "Pending"
    },
    {
        name: "Medicine B",
        person: "Mother",
        time: "09:00 AM",
        status: "Taken"
    },
    {
        name: "Medicine C",
        person: "Yathika",
        time: "08:00 PM",
        status: "Pending"
    }
];

function renderMedicines() {
    const container = document.getElementById("medicineList");

    container.innerHTML = medicines.map((medicine, index) => `
        <div class="medicine-row">
            <span>💊</span>

            <div class="record-info">
                <strong>${medicine.name}</strong>
                <p>${medicine.person} · ${medicine.time}</p>
                <p>Status: ${medicine.status}</p>
            </div>

            <button class="secondary-btn"
                onclick="markMedicineTaken(${index})">
                ${medicine.status === "Taken" ? "Taken ✓" : "Mark Taken"}
            </button>
        </div>
    `).join("");
}

function addMedicine() {
    const name = prompt("Enter medicine name:");

    if (!name || !name.trim()) {
        return;
    }

    const person = prompt("Enter patient name:");

    if (!person || !person.trim()) {
        return;
    }

    const time = prompt(
        "Enter medicine time:",
        "08:00 AM"
    );

    if (!time || !time.trim()) {
        return;
    }

    medicines.push({
        name: name.trim(),
        person: person.trim(),
        time: time.trim(),
        status: "Pending"
    });

    renderMedicines();

    alert("Medicine added to the demo schedule!");
}

function markMedicineTaken(index) {
    medicines[index].status = "Taken";

    renderMedicines();

    alert(
        "Medicine marked as taken.\n" +
        "In the full application, connected family members " +
        "would receive this update."
    );
}


// Health alerts

let alerts = [
    {
        title: "Medicine reminder",
        message: "Father's scheduled medicine is unconfirmed.",
        icon: "💊",
        read: false
    },
    {
        title: "Checkup overdue",
        message: "Father's scheduled checkup needs attention.",
        icon: "📅",
        read: false
    },
    {
        title: "New medical report",
        message: "Mother uploaded a blood test report.",
        icon: "📄",
        read: false
    }
];

function renderAlerts() {
    const container = document.getElementById("alertList");

    container.innerHTML = alerts.map((alert, index) => `
        <div class="alert-row">
            <span>${alert.icon}</span>

            <div class="record-info">
                <strong>${alert.title}</strong>
                <p>${alert.message}</p>
                <p>${alert.read ? "Read" : "Unread"}</p>
            </div>

            <button class="text-btn"
                onclick="markAlertRead(${index})">
                ${alert.read ? "Read ✓" : "Mark read"}
            </button>
        </div>
    `).join("");
}

function markAlertRead(index) {
    alerts[index].read = true;
    renderAlerts();
}

function markAllRead() {
    alerts.forEach(alert => {
        alert.read = true;
    });

    renderAlerts();

    alert("All alerts marked as read.");
}


// Initial rendering

renderFamily();
renderRecords();
renderAppointments();
renderMedicines();
renderAlerts();

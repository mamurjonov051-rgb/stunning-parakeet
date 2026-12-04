
let patients = JSON.parse(localStorage.getItem("patients")) || [];
let doctors = JSON.parse(localStorage.getItem("doctors")) || [];
let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
let prescriptions = JSON.parse(localStorage.getItem("prescriptions")) || [];

function saveData() {
    localStorage.setItem("patients", JSON.stringify(patients));
    localStorage.setItem("doctors", JSON.stringify(doctors));
    localStorage.setItem("appointments", JSON.stringify(appointments));
    localStorage.setItem("prescriptions", JSON.stringify(prescriptions));
    renderAll();
}

function showPage(page) {
    document.querySelectorAll(".page").forEach(p => {
        p.classList.add("hidden");
    });

    document.getElementById(page).classList.remove("hidden");
}

function addPatient() {
    const name = document.getElementById("patientName").value.trim();
    const phone = document.getElementById("patientPhone").value.trim();

    if (!name || !phone) {
        alert("Bemor ismi va telefonini kiriting!");
        return;
    }

    patients.push({id: Date.now(), name, phone});

    document.getElementById("patientName").value = "";
    document.getElementById("patientPhone").value = "";

    saveData();
}

function addDoctor() {
    const name = document.getElementById("doctorName").value.trim();
    const specialty = document.getElementById("doctorSpecialty").value.trim();

    if (!name || !specialty) {
        alert("Barcha maydonlarni to‘ldiring!");
        return;
    }

    doctors.push({id: Date.now(), name, specialty});

    document.getElementById("doctorName").value = "";
    document.getElementById("doctorSpecialty").value = "";

    saveData();
}

function addAppointment() {
    const patient = document.getElementById("appointmentPatient").value.trim();
    const doctor = document.getElementById("appointmentDoctor").value.trim();
    const date = document.getElementById("appointmentDate").value;

    if (!patient || !doctor || !date) {
        alert("Barcha ma’lumotlarni kiriting!");
        return;
    }

    appointments.push({id: Date.now(), patient, doctor, date});

    saveData();
}

function addPrescription() {
    const patient = document.getElementById("prescriptionPatient").value.trim();
    const medicine = document.getElementById("medicine").value.trim();
    const dose = document.getElementById("dose").value.trim();

    if (!patient || !medicine || !dose) {
        alert("Barcha maydonlarni to‘ldiring!");
        return;
    }

    prescriptions.push({id: Date.now(), patient, medicine, dose});

    saveData();
}

function renderPatients() {
    const search = document.getElementById("patientSearch").value.toLowerCase();

    const list = patients.filter(p =>
        (p.name + " " + p.phone).toLowerCase().includes(search)
    );

    document.getElementById("patientList").innerHTML =
        list.map(p => `
            <div class="item">
                <span>${escapeHTML(p.name)} — ${escapeHTML(p.phone)}</span>
                <button onclick="deleteItem('patients', ${p.id})">O‘chirish</button>
            </div>
        `).join("") || "<p>Bemorlar topilmadi.</p>";
}

function renderDoctors() {
    document.getElementById("doctorList").innerHTML =
        doctors.map(d => `
            <div class="item">
                <span>${escapeHTML(d.name)} — ${escapeHTML(d.specialty)}</span>
                <button onclick="deleteItem('doctors', ${d.id})">O‘chirish</button>
            </div>
        `).join("") || "<p>Shifokorlar mavjud emas.</p>";
}

function renderAppointments() {
    document.getElementById("appointmentList").innerHTML =
        appointments.map(a => `
            <div class="item">
                <span>${escapeHTML(a.patient)} — ${escapeHTML(a.doctor)} — ${escapeHTML(a.date)}</span>
                <button onclick="deleteItem('appointments', ${a.id})">O‘chirish</button>
            </div>
        `).join("") || "<p>Qabullar mavjud emas.</p>";
}

function renderPrescriptions() {
    document.getElementById("prescriptionList").innerHTML =
        prescriptions.map(p => `
            <div class="item">
                <span>${escapeHTML(p.patient)} — ${escapeHTML(p.medicine)} — ${escapeHTML(p.dose)}</span>
                <button onclick="deleteItem('prescriptions', ${p.id})">O‘chirish</button>
            </div>
        `).join("") || "<p>Retseptlar mavjud emas.</p>";
}

function deleteItem(type, id) {
    if (!confirm("Ushbu ma’lumotni o‘chirasizmi?")) return;

    if (type === "patients") patients = patients.filter(x => x.id !== id);
    if (type === "doctors") doctors = doctors.filter(x => x.id !== id);
    if (type === "appointments") appointments = appointments.filter(x => x.id !== id);
    if (type === "prescriptions") prescriptions = prescriptions.filter(x => x.id !== id);

    saveData();
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[c]);
}

function renderAll() {
    renderPatients();
    renderDoctors();
    renderAppointments();
    renderPrescriptions();

    document.getElementById("patientCount").textContent = patients.length;
    document.getElementById("doctorCount").textContent = doctors.length;
    document.getElementById("appointmentCount").textContent = appointments.length;
}

renderAll();

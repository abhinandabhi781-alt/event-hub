// Get saved registrations from the browser.
// This keeps registrations available when changing pages or refreshing.
var registrations = JSON.parse(localStorage.getItem("eventRegistrations")) || [];
var cancelledCount = Number(localStorage.getItem("cancelledCount")) || 0;

// Save the registrations in browser storage.
function saveRegistrations() {
    localStorage.setItem("eventRegistrations", JSON.stringify(registrations));
    localStorage.setItem("cancelledCount", cancelledCount);
}

// Validate and register a participant.
function registerUser(event) {
    event.preventDefault();

    var name = document.getElementById("fullName").value.trim();
    var email = document.getElementById("email").value.trim();
    var mobile = document.getElementById("mobile").value.trim();
    var gender = document.querySelector('input[name="gender"]:checked');
    var department = document.getElementById("department").value;
    var year = document.getElementById("year").value;
    var selectedEvent = document.getElementById("selectedEvent").value;
    var interests = document.querySelectorAll('input[name="interest"]:checked');
    var message = document.getElementById("formMessage");

    if (name.length < 3) {
        message.textContent = "Name must contain at least 3 characters.";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        message.textContent = "Enter a valid email address.";
        return;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
        message.textContent = "Mobile number must contain exactly 10 digits.";
        return;
    }

    if (gender === null) {
        message.textContent = "Please select gender.";
        return;
    }

    if (department === "" || year === "") {
        message.textContent = "Please select department and year.";
        return;
    }

    if (selectedEvent === "") {
        message.textContent = "Please select an event.";
        return;
    }

    if (interests.length === 0) {
        message.textContent = "Select at least one area of interest.";
        return;
    }

    var interestText = "";
    for (var i = 0; i < interests.length; i++) {
        interestText += interests[i].value + " ";
    }

    var newRegistration = {
        id: "EVT" + (1001 + registrations.length),
        name: name,
        email: email,
        mobile: mobile,
        gender: gender.value,
        department: department,
        year: year,
        interests: interestText,
        eventId: Number(selectedEvent),
        date: new Date().toLocaleDateString(),
        status: "Registered",
        comments: document.getElementById("comments").value
    };

    registrations.push(newRegistration);
    saveRegistrations();

    message.textContent = "Registration successful! Your ID is " + newRegistration.id;
    document.getElementById("registrationForm").reset();
}

// Display registrations in the registrations page.
function showRegistrations() {
    var table = document.getElementById("registrationTable");

    if (table === null) {
        return;
    }

    table.innerHTML = "";

    for (var i = 0; i < registrations.length; i++) {
        var eventName = "Unknown Event";

        for (var j = 0; j < events.length; j++) {
            if (events[j].id === registrations[i].eventId) {
                eventName = events[j].name;
            }
        }

        var action = "—";
        if (registrations[i].status === "Registered") {
            action = `<button onclick="cancelRegistration('${registrations[i].id}')">Cancel</button>`;
        }

        table.innerHTML += `
            <tr>
                <td>${registrations[i].id}</td>
                <td>${registrations[i].name}</td>
                <td>${registrations[i].email}</td>
                <td>${eventName}</td>
                <td>${registrations[i].date}</td>
                <td>${registrations[i].status}</td>
                <td>${action}</td>
            </tr>
        `;
    }

    if (registrations.length === 0) {
        table.innerHTML = '<tr><td colspan="7">No registrations available.</td></tr>';
    }
}

// Cancel a registration.
function cancelRegistration(registrationId) {
    var answer = confirm("Are you sure you want to cancel this registration?");

    if (answer === true) {
        for (var i = 0; i < registrations.length; i++) {
            if (registrations[i].id === registrationId &&
                registrations[i].status === "Registered") {
                registrations[i].status = "Cancelled";
                cancelledCount++;
            }
        }

        saveRegistrations();
        showRegistrations();
        updateDashboard();
    }
}

showRegistrations();

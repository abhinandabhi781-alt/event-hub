// Calculate and display dashboard values.
function updateDashboard() {
    var totalEventsBox = document.getElementById("totalEvents");

    // Dashboard is on registrations.html only.
    if (totalEventsBox === null) {
        return;
    }

    var technical = 0;
    var cultural = 0;

    for (var i = 0; i < events.length; i++) {
        if (events[i].category === "Technical Workshop") {
            technical++;
        }

        if (events[i].category === "Cultural Event") {
            cultural++;
        }
    }

    document.getElementById("totalEvents").textContent = events.length;
    document.getElementById("totalRegistrations").textContent = registrations.length;
    document.getElementById("technicalEvents").textContent = technical;
    document.getElementById("culturalEvents").textContent = cultural;
    document.getElementById("cancelledRegistrations").textContent = cancelledCount;
}

updateDashboard();

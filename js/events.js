// Event details are stored in an array.
var events = [
    {
        id: 1,
        name: "Web Development Workshop",
        category: "Technical Workshop",
        date: "10-12-2026",
        venue: "Computer Lab",
        description: "Learn HTML, CSS and JavaScript.",
        fee: "Free",
        image: "images/web-development-workshop.svg"
        
    },
    {
        id: 2,
        name: "Artificial Intelligence Seminar",
        category: "Seminar",
        date: "15-12-2026",
        venue: "Main Auditorium",
        description: "Learn the basics of Artificial Intelligence.",
        fee: "₹100",
        image: "images/artificial-intelligence-seminar.svg"
    },
    {
        id: 3,
        name: "Coding Competition",
        category: "Coding Competition",
        date: "20-12-2026",
        venue: "Programming Lab",
        description: "Show your programming skills.",
        fee: "₹50",
        image: "images/coding-competition.svg"
    },
    {
        id: 4,
        name: "College Cultural Fest",
        category: "Cultural Event",
        date: "25-12-2026",
        venue: "College Ground",
        description: "Enjoy music, dance and cultural programmes.",
        fee: "Free",
        image: "images/college-cultural-fest.svg"
    },
    {
        id: 5,
        name: "Career Guidance Session",
        category: "Career Development",
        date: "28-12-2026",
        venue: "Seminar Hall",
        description: "Get tips for interviews and job preparation.",
        fee: "Free",
        image: "images/career-guidance-session.svg"
    }
];

// Display events on the events page.
function showEvents() {
    var eventList = document.getElementById("eventList");

    // Stop if this page does not contain the event list.
    if (eventList === null) {
        return;
    }

    var searchText = document.getElementById("searchInput").value.toLowerCase();
    var category = document.getElementById("categoryFilter").value;
    eventList.innerHTML = "";
    var count = 0;

    for (var i = 0; i < events.length; i++) {
        var name = events[i].name.toLowerCase();

        if (name.includes(searchText) &&
            (category === "All" || category === events[i].category)) {

            eventList.innerHTML += `
                <div class="event-card">
                    <img src="${events[i].image}" alt="${events[i].name}">
                    <h3>${events[i].name}</h3>
                    <p><b>Category:</b> ${events[i].category}</p>
                    <p><b>Date:</b> ${events[i].date}</p>
                    <p><b>Venue:</b> ${events[i].venue}</p>
                    <p>${events[i].description}</p>
                    <p><b>Fee:</b> ${events[i].fee}</p>
                    <button onclick="viewDetails(${events[i].id})">View Details</button>
                    <button onclick="chooseEvent(${events[i].id})">Register Now</button>
                </div>
            `;
            count++;
        }
    }

    if (count === 0) {
        document.getElementById("noEvents").textContent = "No matching events found.";
    } else {
        document.getElementById("noEvents").textContent = "";
    }
}

// Display full details of an event.
function viewDetails(eventId) {
    for (var i = 0; i < events.length; i++) {
        if (events[i].id === eventId) {
            alert("Event: " + events[i].name +
                "\nCategory: " + events[i].category +
                "\nDate: " + events[i].date +
                "\nVenue: " + events[i].venue +
                "\nDescription: " + events[i].description +
                "\nFee: " + events[i].fee);
        }
    }
}

// Move the selected event into the registration form.
function chooseEvent(eventId) {
    var dropdown = document.getElementById("selectedEvent");
    if (dropdown !== null) {
        dropdown.value = eventId;
        document.getElementById("register").scrollIntoView();
    }
}

// Fill the event dropdown.
function loadEventOptions() {
    var dropdown = document.getElementById("selectedEvent");

    if (dropdown === null) {
        return;
    }

    for (var i = 0; i < events.length; i++) {
        var option = document.createElement("option");
        option.value = events[i].id;
        option.textContent = events[i].name;
        dropdown.appendChild(option);
    }
}

loadEventOptions();
showEvents();

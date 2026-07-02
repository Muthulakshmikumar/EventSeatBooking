async function loadEvents() {

    try {

        const response = await fetch(
            "http://127.0.0.1:8000/events/"
        );

        const events = await response.json();

        const container =
            document.getElementById(
                "events-container"
            );

        container.innerHTML = "";

        events.forEach(event => {

            container.innerHTML += `

                <div class="event-card">

                    <h2>${event.title}</h2>

                    <p>
                        ${event.description}
                    </p>

                    <p>
                        📍 Location:
                        ${event.location}
                    </p>

                    <p>
                        📅 Date:
                        ${event.date}
                    </p>

                    <button
                        onclick="viewSeats(${event.id})">
                        View Seats
                    </button>

                </div>

            `;
        });

    } catch(error){

        console.log(error);

        alert(
            "Unable to load events"
        );
    }
}

function viewSeats(eventId){

    localStorage.setItem(
        "event_id",
        eventId
    );

    alert(
        "Selected Event ID: " +
        eventId
    );

    window.location.href =
        "seats.html";
}

loadEvents();
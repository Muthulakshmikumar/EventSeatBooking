const eventId =
localStorage.getItem("event_id");


const seatId =
localStorage.getItem("seat_id");



async function loadBookingDetails(){


    const eventResponse =
    await fetch(

        `http://127.0.0.1:8000/events/${eventId}`

    );


    const event =
    await eventResponse.json();



    const seatResponse =
    await fetch(

        `http://127.0.0.1:8000/seats/${seatId}`

    );


    const seat =
    await seatResponse.json();



    document.getElementById(
        "booking-info"
    ).innerHTML = `


    <h2>
    ${event.title}
    </h2>


    <p>
    📍 ${event.location}
    </p>


    <p>
    📅 ${event.date}
    </p>


    <p>
    💺 Seat:
    ${seat.seat_number}
    </p>


    `;


}



async function confirmBooking(){


    const token =
    localStorage.getItem("token");



    const response =
    await fetch(

        "http://127.0.0.1:8000/bookings/",

        {

            method:"POST",

            headers:{

                "Content-Type":
                "application/json",


                "Authorization":
                "Bearer " + token

            },


            body:JSON.stringify({

                user_id:1,

                event_id:eventId,

                seat_id:seatId

            })

        }

    );



    const data =
    await response.json();



    if(response.ok){


        alert(
            "Booking Successful!"
        );


        window.location.href =
        "mybookings.html";


    }

    else{


        alert(
            data.detail
        );

    }


}



loadBookingDetails();
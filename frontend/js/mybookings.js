async function loadBookings(){


    const token =
        localStorage.getItem("token");


    try{


        const bookingResponse =
        await fetch(

            "http://127.0.0.1:8000/bookings/",

            {

                headers:{

                    "Authorization":
                    "Bearer " + token

                }

            }

        );


        const bookingData =
        await bookingResponse.json();



        const container =
        document.getElementById(
            "bookings-container"
        );


        container.innerHTML = "";



        for(
            let booking of bookingData.bookings
        ){


            const eventResponse =
            await fetch(

                `http://127.0.0.1:8000/events/${booking.event_id}`

            );


            const event =
            await eventResponse.json();



            const seatResponse =
            await fetch(

                `http://127.0.0.1:8000/seats/${booking.seat_id}`

            );


            const seat =
            await seatResponse.json();



            container.innerHTML += `


            <div class="event-card">


                <h2>
                    🎟️ ${event.title}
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


                <p>
                    ✅ Status:
                    ${booking.status}
                </p>


            </div>


            `;


        }



    }


    catch(error){

        console.log(error);

        alert(
            "Unable to load bookings"
        );

    }


}



loadBookings();
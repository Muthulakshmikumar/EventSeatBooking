import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MyBookings.css";

function MyBookings() {

    const [bookings, setBookings] = useState([]);
    const [events, setEvents] = useState([]);
    const [seats, setSeats] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {

        const token = localStorage.getItem("token");

        // Fetch bookings
        fetch(
            "http://127.0.0.1:8000/bookings/",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        )
        .then(response => response.json())
        .then(data => {

            console.log("BOOKINGS RESPONSE:", data);

            if (Array.isArray(data)) {
                setBookings(data);
            }

        });

        // Fetch events
        fetch(
            "http://127.0.0.1:8000/events/"
        )
        .then(response => response.json())
        .then(data => {

            console.log("EVENTS RESPONSE:", data);

            setEvents(data);

        });

        // Fetch seats
        fetch(
            "http://127.0.0.1:8000/seats/"
        )
        .then(response => response.json())
        .then(data => {

            console.log("SEATS RESPONSE:", data);

            setSeats(data);

        });

    }, []);



    const getEventName = (eventId) => {

        const event = events.find(
            (event) => event.id === eventId
        );

        return event ? event.title : "Unknown Event";
    };



    const getSeatNumber = (seatId) => {

        const seat = seats.find(
            (seat) => seat.id === seatId
        );

        return seat ? seat.seat_number : seatId;
    };



    return (

        <div className="mybooking-container">

            <h1>🎟 My Bookings</h1>

            {
                bookings.length === 0

                ?

                <h2>No bookings found</h2>

                :

                bookings.map((booking) => (

                    <div
                        className="ticket-card"
                        key={booking.id}
                    >

                        <h2>🎫 EventHub Ticket</h2>

                        <div className="details">

                            <p>
                                🆔 Booking ID :
                                {" "}
                                {booking.id}
                            </p>

                            <p>
                                🎪 Event Name :
                                {" "}
                                <b>
                                    {getEventName(booking.event_id)}
                                </b>
                            </p>

                            <p>
                                💺 Seat Number :
                                {" "}
                                <b>
                                    {getSeatNumber(booking.seat_id)}
                                </b>
                            </p>

                            <p>
                                Status :
                                {" "}
                                <span className="confirmed">
                                    {booking.status}
                                </span>
                            </p>

                        </div>

                    </div>

                ))
            }

            <button
                onClick={() => navigate("/events")}
            >
                ⬅ Back to Events
            </button>

        </div>

    );
}

export default MyBookings;
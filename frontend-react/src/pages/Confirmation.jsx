import React from "react";
import {useLocation,useNavigate} from "react-router-dom";
import "./Confirmation.css";


function Confirmation(){


const location = useLocation();

const navigate = useNavigate();


const booking = location.state;





return(


<div className="confirmation-container">



{

booking ?


<div className="confirmation-card">



<h1>

🎉 Booking Confirmed

</h1>



<p>

Booking ID :

<b>{booking.id}</b>

</p>




<p>

Event ID :

<b>{booking.event_id}</b>

</p>




<p>

Seat ID :

<b>{booking.seat_id}</b>

</p>




<p>

Status :

<b>{booking.status}</b>

</p>




<button

onClick={()=>navigate("/my-bookings")}

>

View My Bookings

</button>




</div>



:


<div>


<h2>

No booking details found

</h2>


<button

onClick={()=>navigate("/events")}

>

Back to Events

</button>


</div>



}



</div>


)


}


export default Confirmation;
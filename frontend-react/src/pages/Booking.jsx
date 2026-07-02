import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "./Booking.css";


function Booking(){


const {eventId} = useParams();

const navigate = useNavigate();



const [seats,setSeats] = useState([]);

const [selectedSeat,setSelectedSeat] = useState(null);







useEffect(()=>{


getSeats();


},[]);








const getSeats = async()=>{


try{


const response = await axios.get(


`http://127.0.0.1:8000/seats/event/${eventId}`


);



setSeats(response.data);



}



catch(error){


console.log(error);


}



};









const availableSeats = seats.filter(


(seat)=>seat.is_available


).length;









const confirmBooking = async()=>{



if(!selectedSeat){


alert("Select a seat first");


return;


}







try{



const token = localStorage.getItem("token");



console.log("TOKEN:",token);





if(!token){



alert("Session expired. Please login again");



navigate("/");



return;



}







const response = await axios.post(



"http://127.0.0.1:8000/bookings/",





{


event_id:Number(eventId),


seat_id:selectedSeat.id


},





{


headers:{



Authorization:`Bearer ${token}`



}



}



);








console.log(


"BOOKING RESPONSE",


response.data


);









navigate(


"/confirmation",


{


state:response.data



}


);





}





catch(error){



console.log(


"BOOKING ERROR:",


error.response


);




alert("Booking failed");



}



};









return(



<div className="booking-container">





<h1>

Select Your Seat

</h1>







<div className="seat-info">



<h3>

🟢 Available Seats : {availableSeats}

</h3>






<h3>


💺 Selected Seat :


{

selectedSeat


?


selectedSeat.seat_number


:


"No seat selected"



}



</h3>



</div>









<div className="seat-layout">



{

seats.map((seat)=>(



<div


key={seat.id}





className={





seat.is_available



?



selectedSeat?.id === seat.id



?


"seat selected"



:


"seat available"




:



"seat booked"





}







onClick={()=>{



if(seat.is_available){



setSelectedSeat(seat);



}



}}





>



{seat.seat_number}



</div>





))



}





</div>








<div className="legend">



<p>

🟢 Available

</p>




<p>

🔴 Booked

</p>





<p>

🔵 Selected

</p>



</div>








<button


className="confirm-btn"


onClick={confirmBooking}



>


Confirm Booking



</button>







</div>



);



}



export default Booking;
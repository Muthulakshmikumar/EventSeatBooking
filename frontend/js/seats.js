async function loadSeats(){

const eventId =
localStorage.getItem("event_id");


try{


const response = await fetch(

`http://127.0.0.1:8000/seats/event/${eventId}`

);


const seats =
await response.json();



const container =
document.getElementById(
"seats-container"
);



container.innerHTML="";



seats.forEach(seat=>{


let seatButton =
document.createElement("button");


seatButton.innerText =
seat.seat_number;



seatButton.className =
seat.is_available
? "available"
: "booked";



if(seat.is_available){


seatButton.onclick=function(){


localStorage.setItem(
"seat_id",
seat.id
);


window.location.href =
"bookings.html";


}


}


container.appendChild(
seatButton
);



});


}

catch(error){


console.log(error);

alert(
"Unable to load seats"
);


}

}


function goBack(){

window.location.href =
"events.html";

}



loadSeats();
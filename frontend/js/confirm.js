async function confirmBooking(){
    alert("CONFIRM BUTTON CLICKED")

    let event_id = localStorage.getItem("event_id");
    let seat_id = localStorage.getItem("seat_id");
    let token = localStorage.getItem("token");
    alert("TOKEN = " + token);


    let response = await fetch(
        "http://127.0.0.1:8000/bookings/",
        {
            method:"POST",

            headers:{
                "Content-Type":"application/json",
                "Authorization":"Bearer " + token
            },

            body:JSON.stringify({

                event_id:Number(event_id),
                seat_id:Number(seat_id)

            })
        }
    );


    let data = await response.json();


    if(response.ok){

        alert("Booking Confirmed!");

        window.location.href="mybookings.html";

    }
    else{

        alert(data.detail);

    }

} 
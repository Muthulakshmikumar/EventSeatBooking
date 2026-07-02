import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Events.css";

function Events() {


const [events,setEvents] = useState([]);

const navigate = useNavigate();


const username = localStorage.getItem("username");



const eventImages = {


    "Python Workshop":
    "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",


    "AR Rahman Live Concert":
    "https://images.unsplash.com/photo-1501386761578-eac5c94b800a",


    "Classical Dance Festival":
    "https://images.unsplash.com/photo-1503095396549-807759245b35",


    "Python Programming Workshop":
    "https://images.unsplash.com/photo-1526379095098-d400fd0bf935",


    "Data Science Summit":
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71",


    "Machine Learning Bootcamp":
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",


    "Rock Night 2026":
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30",


    "National Cultural Fest":
    "https://images.unsplash.com/photo-1529156069898-49953e39b3ac",


    "Artificial Intelligence Conference":
    "https://images.unsplash.com/photo-1485827404703-89b55fcc595e",


    "Career Guidance Seminar":
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902",


    "Startup Innovation Expo":
    "https://images.unsplash.com/photo-1556761175-b413da4baf72"


};





useEffect(()=>{


fetch("http://127.0.0.1:8000/events/")


.then(response=>response.json())


.then(data=>{


setEvents(data);


})


.catch(error=>{


console.log(error);


});


},[]);






return(


<div className="events-page">



<div className="header-section">

    <h1>
        Welcome {username ? username : "User"} 👋
    </h1>

    <button
        className="logout-btn"
        onClick={() => {

            localStorage.removeItem("token");
            localStorage.removeItem("username");

            navigate("/");

        }}
    >
        Logout
    </button>

</div>



<h2>
Upcoming Events
</h2>




<div className="events-container">


{

events.map((event)=>(



<div className="event-card" key={event.id}>


<img

src={eventImages[event.title]}

alt={event.title}

/>




<div className="event-content">



<h2>

{event.title}

</h2>




<p>
📍 {event.location}
</p>




<p>
📅 {event.date}
</p>




<p>
{event.description}
</p>





<button

onClick={()=>navigate(`/booking/${event.id}`)}

>

Book Seats


</button>




</div>



</div>


))


}



</div>



</div>


);


}


export default Events;
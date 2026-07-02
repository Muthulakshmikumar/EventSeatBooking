import React from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";


function Navbar(){


    const navigate = useNavigate();



    const logout = ()=>{


        localStorage.removeItem("token");


        navigate("/");


    };



    return(


        <nav className="navbar">


            <h2>

            🎟 EventHub

            </h2>



            <div>


                <button
                onClick={()=>navigate("/events")}
                >

                Events

                </button>




                <button
                onClick={()=>navigate("/my-bookings")}
                >

                My Bookings

                </button>




                <button
                onClick={logout}
                >

                Logout

                </button>



            </div>



        </nav>


    )



}


export default Navbar;
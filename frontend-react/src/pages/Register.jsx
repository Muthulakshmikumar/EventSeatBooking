import React, {useState} from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom";
import "./Login.css";


function Register(){


    const navigate = useNavigate();


    const [username,setUsername] = useState("");

    const [email,setEmail] = useState("");

    const [password,setPassword] = useState("");






    const registerUser = async()=>{


        try{


            const response = await axios.post(


                "http://127.0.0.1:8000/users/",



                {


                    username: username,


                    email: email,


                    password: password


                }



            );





            console.log(response.data);





            alert("Registration Successful");



            navigate("/");



        }



        catch(error){



            console.log(error.response);



            alert("Registration Failed");


        }



    };









    return(



        <div className="login-page">



            <div className="overlay">





                <div className="login-card">






                    <h1>

                    🎟 EventHub

                    </h1>





                    <h2>

                    Register

                    </h2>









                    <input


                    type="text"


                    placeholder="Username"


                    value={username}


                    onChange={(e)=>

                    setUsername(e.target.value)

                    }


                    />









                    <input


                    type="email"


                    placeholder="Email"


                    value={email}


                    onChange={(e)=>

                    setEmail(e.target.value)

                    }


                    />









                    <input


                    type="password"


                    placeholder="Password"


                    value={password}


                    onChange={(e)=>

                    setPassword(e.target.value)

                    }


                    />









                    <button


                    onClick={registerUser}


                    >

                    Register

                    </button>








                    <p>


                    Already have an account?



                    <span


                    onClick={()=>navigate("/")}



                    style={{

                    cursor:"pointer",

                    color:"#667eea",

                    marginLeft:"5px",

                    fontWeight:"bold"

                    }}



                    >

                    Login

                    </span>



                    </p>







                </div>






            </div>





        </div>



    )


}



export default Register;
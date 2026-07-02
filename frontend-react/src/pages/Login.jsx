import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";


function Login(){


const [username,setUsername] = useState("");

const [password,setPassword] = useState("");


const navigate = useNavigate();





const handleLogin = async()=>{


    try{


        const formData = new URLSearchParams();


        formData.append(
            "username",
            username
        );


        formData.append(
            "password",
            password
        );






        const response = await axios.post(


            "http://127.0.0.1:8000/users/login",


            formData,


            {

                headers:{

                    "Content-Type":
                    "application/x-www-form-urlencoded"

                }

            }



        );






        console.log(response.data);






        // saving authentication token

        localStorage.setItem(


            "token",


            response.data.access_token


        );





        // saving username for welcome message

        localStorage.setItem(


            "username",


            username


        );







        alert("Login Successful");



        navigate("/events");



    }




    catch(error){



        console.log(error.response);



        alert("Login Failed");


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

Login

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


type="password"


placeholder="Password"


value={password}


onChange={(e)=>


setPassword(e.target.value)


}


/>









<button


onClick={handleLogin}


>


Login


</button>









<p>


New user?





<span



onClick={()=>navigate("/register")}




style={{


cursor:"pointer",


color:"#667eea",


marginLeft:"5px",


fontWeight:"bold"


}}



>


Register


</span>



</p>







</div>







</div>





</div>



)


}



export default Login;
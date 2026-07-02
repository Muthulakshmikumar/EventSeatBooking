async function registerUser() {

    const username =
        document.getElementById("username").value;

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    console.log(username, email, password);

    try {

        const response = await fetch(
            "http://127.0.0.1:8000/users/",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    username: username,
                    email: email,
                    password: password
                })
            }
        );

        console.log(response);

        if (response.ok) {

    alert("Registration Successful!");
    window.location.href = "login.html";

} else {

    const errorData = await response.text();

    alert("Registration Failed: " + errorData);
}

    } catch (error) {

        console.log(error);

        alert("Error connecting to backend");
    }
}
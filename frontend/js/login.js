async function loginUser() {

    const username =
        document.getElementById("username").value;

    const password =
        document.getElementById("password").value;

    const formData = new URLSearchParams();

    formData.append("username", username);
    formData.append("password", password);

    try {

        const response = await fetch(
            "http://127.0.0.1:8000/auth/login",
            {
                method: "POST",

                headers: {
                    "Content-Type":
                        "application/x-www-form-urlencoded"
                },

                body: formData
            }
        );

        const data = await response.json();

        if(response.ok){

            localStorage.setItem(
                "token",
                data.access_token
            );

            alert("Login Successful!");

            window.location.href =
                "events.html";

        } else {

            alert(
                data.detail
            );
        }

    } catch(error){

        console.log(error);

        alert(
            "Cannot connect to backend"
        );
    }
}
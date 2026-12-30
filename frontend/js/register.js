function register() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let role = document.getElementById("role").value;

    fetch("http://localhost:8080/api/users/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: name,
            email: email,
            password: password,
            role: role
        })
    })
    .then(response => response.json())
    .then(user => {

        document.getElementById("message").innerText =
            "Registration successful! Welcome " + user.name;

    })
    .catch(error => {

        document.getElementById("message").innerText =
            "Registration failed";

        console.log(error);
    });
}
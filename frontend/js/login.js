function login() {

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    fetch("http://localhost:8080/api/users/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email,
            password: password
        })
    })
    .then(response => {

        if (!response.ok) {
            throw new Error("Invalid email or password");
        }

        return response.json();
    })
    .then(user => {

        localStorage.setItem("userId", user.id);
        localStorage.setItem("userName", user.name);
        localStorage.setItem("userEmail", user.email);
        localStorage.setItem("userRole", user.role);

        document.getElementById("message").innerText =
            "Login successful! Welcome " + user.name;

    })
    .catch(error => {

        document.getElementById("message").innerText =
            error.message;

    });
}
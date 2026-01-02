function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (user === "admin" && pass === "seed123") {
        window.location.href = "index.html";
    } else {
        document.getElementById("message").innerText = "Incorrect login";
    }
}


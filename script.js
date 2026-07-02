document.addEventListener("DOMContentLoaded", () => {
    const loginBtn = document.getElementById("loginBtn");

    loginBtn.addEventListener("click", (e) => {
        e.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();

        if (username === "") {
            alert("Please enter your username!");
            return;
        }

        if (password === "") {
            alert("Please enter your password!");
            return;
        }

        // Login Credentials
        if (username === "admin" && password === "admin123") {
            alert("Login Successful!");
            window.location.href = "dashboard.html";
        } else {
            alert("Invalid Username or Password!");
        }
    });
});
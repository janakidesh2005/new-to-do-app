document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const errorMsg = document.getElementById("errorMsg");

    loginForm.addEventListener("submit", (e) => {
        // Prevent page from reloading on submit
        e.preventDefault();
        
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();
        
        // Clear out any previous error messages
        errorMsg.textContent = "";

        if (username === "" || password === "") {
            errorMsg.textContent = "⚠️ Please enter username and password!";
            return;
        }
        
        // Match credentials using your desired password 'admin123'
        if (username === "admin" && password === "admin123") {
            localStorage.setItem("loggedIn", "true");
            window.location.href = "dashboard.html";
        } else {
            errorMsg.textContent = "❌ Invalid Username or Password!";
        }
    });
});
const express = require("express");
const path = require("path");

const app = express();
const PORT = 5000;

// Serve all files from my-dashboard
app.use(express.static(path.join(__dirname, "my-dashboard")));

// Default route -> login page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "my-dashboard", "login.html"));
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
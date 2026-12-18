
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Configure EJS as the view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware to read form data
app.use(express.urlencoded({ extended: true }));

// Serve static CSS files
app.use(express.static(path.join(__dirname, "public")));

// Display registration form
app.get("/", (req, res) => {
    res.render("index");
});

// Handle form submission
app.post("/register", (req, res) => {
    const { fullName, email, department } = req.body;

    // Render a dynamic confirmation page
    res.render("success", {
        name: fullName,
        email: email,
        department: department
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

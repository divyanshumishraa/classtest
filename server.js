// server.js
const express = require("express");
const app = express();

// Middleware to parse JSON
app.use(express.json());

// Custom middleware for logging
app.use((req, res, next) => {
    const currentTime = new Date().toLocaleString();
    console.log(`Request received at: ${currentTime} | ${req.method} ${req.url}`);
    next();
});

// In-memory user storage
let users = [];

// Helper function for JSON responses
const jsonResponse = (message) => {
    return {
        message,
        time: new Date().toLocaleString(),
    };
};

// 1. SERVER SETUP
app.get("/", (req, res) => {
    res.json(jsonResponse("Server Running"));
});

// 2. USER ROUTES
// GET all users
app.get("/users", (req, res) => {
    res.json({ users, time: new Date().toLocaleString() });
});

// POST add new user
app.post("/users", (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json(jsonResponse("Name and email are required"));
    }

    const duplicate = users.find((u) => u.email === email);
    if (duplicate) {
        return res.status(400).json(jsonResponse("Email already exists"));
    }

    const newUser = { id: users.length + 1, name, email };
    users.push(newUser);
    res.json(jsonResponse("User added successfully"));
});

// DELETE user by ID
app.delete("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = users.findIndex((u) => u.id === id);

    if (index === -1) {
        return res.status(404).json(jsonResponse("User not found"));
    }

    users.splice(index, 1);
    res.json(jsonResponse("User deleted successfully"));
});

// BONUS: GET user by ID
app.get("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const user = users.find((u) => u.id === id);

    if (!user) {
        return res.status(404).json(jsonResponse("User not found"));
    }

    res.json({ user, time: new Date().toLocaleString() });
});

// 4. LOGIN ROUTE (Basic Authentication)
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json(jsonResponse("All fields required"));
    }

    if (email === "admin@gmail.com" && password === "1234") {
        return res.json(jsonResponse("Login Success"));
    } else {
        return res.status(401).json(jsonResponse("Invalid Credentials"));
    }
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
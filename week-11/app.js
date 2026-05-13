const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json());

// Secret key (used to sign tokens)
const SECRET_KEY = "mysecretkey123";

// Dummy user (for demo)
const user = {
    id: 1,
    username: "admin",
    password: "1234"
};


app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (username === user.username && password === user.password) {
        const token = jwt.sign(
            { id: user.id, username: user.username },
            SECRET_KEY,
            { expiresIn: "1h" }
        );

        res.json({ message: "Login successful", token });
    } else {
        res.status(401).json({ message: "Invalid credentials" });
    }
});


function verifyToken(req, res, next) {
    const authHeader = req.headers["authorization"];

    if (!authHeader) {
        return res.status(403).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
        return res.status(403).json({ message: "Token missing" });
    }

    jwt.verify(token, SECRET_KEY, (err, decoded) => {
        if (err) {
            return res.status(401).json({ message: "Invalid token" });
        }

        req.user = decoded;
        next();
    });
}

app.get("/students", verifyToken, (req, res) => {
    res.json({
        message: "Protected Student Data Access Granted 🚀",
        data: [
            { id: 1, name: "Ravi" },
            { id: 2, name: "Anita" }
        ],
        user: req.user
    });
});


app.listen(3000, () => {
    console.log("JWT Server running on http://localhost:3000");
});

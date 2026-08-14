const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");

const connectDB = require("../config/db");

const itemRoutes = require("../routes/itemRoutes");

dotenv.config();

connectDB();

const app = express();


// Middleware
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Static files
app.use(express.static(path.join(__dirname, "..", "public")));+

app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);


// API routes
app.use("/api/items", itemRoutes);


// Home
app.get("/", (req, res) => {
    res.sendFile(
        path.join(__dirname, "public", "index.html")
    );
});


// 404
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

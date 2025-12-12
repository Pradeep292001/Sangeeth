require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./routes/auth");
const songRoutes = require("./routes/songs");
const playlistRoutes = require("./routes/playlists");

const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const app = express();

// DEBUG LOGGING
app.use((req, res, next) => {
    console.log(`Incoming request: ${req.method} ${req.url}`);
    next();
});

// Security Middleware
app.use(helmet({
    crossOriginResourcePolicy: false, // Allow loading images/audio from other origins/LAN
}));

// Rate Limiting (100 requests per 15 mins)
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
});
// app.use(limiter); // Disable rate limiting for local dev
app.use(cors({ origin: true, credentials: true })); // Allow all origins explicitly
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Serve uploaded files statically
app.use("/uploads", express.static(path.join(__dirname, process.env.UPLOAD_DIR || "uploads")));

app.use("/api/auth", authRoutes);
app.use("/api/songs", songRoutes);
app.use("/api/playlists", playlistRoutes);
app.use("/api/users", require("./routes/users"));

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        const mongod = await MongoMemoryServer.create();
        const mongoUri = mongod.getUri();
        console.warn("⚠️  Using In-Memory Database. Data will be lost on restart. ⚠️");

        await mongoose.connect(mongoUri);
        console.log("MongoDB connected");

        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    } catch (err) {
        console.error("MongoDB connection error", err);
    }
};

startServer();

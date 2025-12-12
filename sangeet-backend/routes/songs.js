const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const Song = require("../models/Song");
const auth = require("../middleware/auth");

const uploadDir = process.env.UPLOAD_DIR || "uploads";
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        const ext = path.extname(file.originalname);
        cb(null, Date.now() + ext);
    },
});

const upload = multer({
    storage,
    limits: { fileSize: 50 * 1024 * 1024 } // 50MB Limit
});

router.post("/upload", auth, upload.single("audio"), async (req, res) => {
    console.log("Upload request received:", req.file ? req.file.originalname : "No file");
    try {
        const { title, artist, album } = req.body;
        if (!req.file) return res.status(400).json({ message: "Audio file is required" });

        const song = new Song({
            title: title || req.file.originalname,
            artist,
            album,
            filePath: req.file.filename,
            uploadedBy: req.user.id,
        });

        await song.save();
        res.json(song);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

router.get("/", async (req, res) => {
    try {
        const songs = await Song.find().sort({ createdAt: -1 }).lean();
        const mapped = songs.map((s) => ({
            id: s._id,
            title: s.title,
            artist: s.artist,
            album: s.album,
            coverUrl: s.coverUrl,
            url: s.filePath.startsWith("http") ? s.filePath : `${req.protocol}://${req.get("host")}/uploads/${s.filePath}`,
            createdAt: s.createdAt,
        }));
        res.json(mapped);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;

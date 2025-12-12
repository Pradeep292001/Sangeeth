const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const User = require("../models/User");

// Get user profile (including saved songs)
router.get("/me", auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).populate("savedSongs");
        res.json(user);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

// Save a song
router.put("/save/:id", auth, async (req, res) => {
    try {
        const songId = req.params.id;
        const user = await User.findById(req.user.id);
        if (!user.savedSongs.includes(songId)) {
            user.savedSongs.push(songId);
            await user.save();
        }
        const updated = await user.populate("savedSongs");
        res.json(updated.savedSongs);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

// Remove a song
router.delete("/save/:id", auth, async (req, res) => {
    try {
        const songId = req.params.id;
        const user = await User.findById(req.user.id);
        user.savedSongs = user.savedSongs.filter(id => id.toString() !== songId);
        await user.save();
        const updated = await user.populate("savedSongs");
        res.json(updated.savedSongs);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;

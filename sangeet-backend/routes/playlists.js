const express = require("express");
const router = express.Router();
const Playlist = require("../models/Playlist");
const auth = require("../middleware/auth");
const Song = require("../models/Song");

router.post("/", auth, async (req, res) => {
    try {
        const { name, description } = req.body;
        const playlist = new Playlist({ name, description, owner: req.user.id });
        await playlist.save();
        res.json(playlist);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

router.get("/", auth, async (req, res) => {
    try {
        const playlists = await Playlist.find({ owner: req.user.id }).populate("songs");
        res.json(playlists);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

router.post("/:playlistId/add", auth, async (req, res) => {
    try {
        const { songId } = req.body;
        const playlist = await Playlist.findById(req.params.playlistId);
        if (!playlist) return res.status(404).json({ message: "Playlist not found" });
        if (playlist.owner.toString() !== req.user.id) return res.status(403).json({ message: "Not owner" });

        playlist.songs.push(songId);
        await playlist.save();
        res.json(playlist);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;

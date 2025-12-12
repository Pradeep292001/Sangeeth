const mongoose = require("mongoose");

const songSchema = new mongoose.Schema({
    title: { type: String, required: true },
    artist: { type: String },
    album: { type: String },
    coverUrl: { type: String },
    filePath: { type: String, required: true },
    duration: { type: Number },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

module.exports = mongoose.model("Song", songSchema);

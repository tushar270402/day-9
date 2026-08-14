const express = require("express");
const cors = require("cors")
const path = require("path")
const notesModel = require("./models/notes.model");
const app = express();

app.use(cors())
app.use(express.json());
app.use(express.static("./public"))

app.post("/api/notes", async(req, res) => {
    const { title, description } = req.body;
    const note = await notesModel.create({ title, description })
    res.status(201).json({
        message: "Note created",
        note
    })
})

app.get("/api/notes", async(req, res) => {
    const notes = await notesModel.find()
    res.status(200).json({
        message: "Fetched notes",
        notes
    })
})

app.delete("/api/notes/:id", async(req, res) => {
    const id = req.params.id
    await notesModel.findByIdAndDelete(id)
    res.status(200).json({
        message: "Note deleted"
    })
})

app.put("/api/notes/:id", async(req, res) => {
    const id = req.params.id;
    const { title, description } = req.body
    await notesModel.findByIdAndUpdate(id, { title, description })
    res.status(200).json({
        message: "Note updated"
    })
})

app.use("*name", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "/public/index.html"))
})


module.exports = app;
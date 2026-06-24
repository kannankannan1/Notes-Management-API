const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let notes = [];
let currentId = 1;

// POST /notes - Create a new note
app.post("/notes", (req, res) => {
  const { title, content } = req.body;

  const note = {
    id: currentId++,
    title,
    content
  };

  notes.push(note);

  res.status(201).json({
    message: "Note created successfully",
    note
  });
});

// GET /notes - Get all notes
app.get("/notes", (req, res) => {
  res.json(notes);
});

// GET /notes/:id - Get a specific note
app.get("/notes/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const note = notes.find(n => n.id === id);

  if (!note) {
    return res.status(404).json({
      message: "Note not found"
    });
  }

  res.json(note);
});

// PUT /notes/:id - Update a note
app.put("/notes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { title, content } = req.body;

  const note = notes.find(n => n.id === id);

  if (!note) {
    return res.status(404).json({
      message: "Note not found"
    });
  }

  note.title = title || note.title;
  note.content = content || note.content;

  res.json({
    message: "Note updated successfully",
    note
  });
});

// DELETE /notes/:id - Delete a note
app.delete("/notes/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const noteIndex = notes.findIndex(n => n.id === id);

  if (noteIndex === -1) {
    return res.status(404).json({
      message: "Note not found"
    });
  }

  notes.splice(noteIndex, 1);

  res.json({
    message: "Note deleted successfully"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
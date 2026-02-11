const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

let notes = [
  {
    id: 1,
    title: "Stack Implementation",
    subject: "DSA",
    description: "LIFO concept explanation",
    uploadedBy: "Anusha"
  },
  {
    id: 2,
    title: "DBMS Basics",
    subject: "DBMS",
    description: "ER diagram explanation",
    uploadedBy: "Rahul"
  }
];

// GET all notes
app.get("/api/notes", (req, res) => {
  res.json(notes);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
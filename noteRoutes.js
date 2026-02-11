const express = require("express");
const router = express.Router();

router.get("/addtest", async (req, res) => {
  await Note.create({
    title: "Stack Implementation",
    description: "LIFO concept explanation",
    subject: "DSA"
  });

  await Note.create({
    title: "DBMS Basics",
    description: "ER diagram explanation",
    subject: "DBMS"
  });

  res.send("Test Notes Added");
});
module.exports = router;

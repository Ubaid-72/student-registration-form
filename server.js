// Developed by Ubaidulla
// Cognifyz Full Stack Development Internship - Task 1

const express = require("express");
const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("form");
});

app.post("/submit", (req, res) => {
  const { name, email, technology, availability } = req.body;

  res.render("result", {
    name,
    email,
    technology,
    availability
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

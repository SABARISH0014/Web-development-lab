import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import student from "./student.js";

const app = express();
app.use(bodyParser.urlencoded({ extended: true}));
app.use(express.static("."));

mongoose.connect("mongodb://localhost:27017/")
.then(() => console.log("DB Connected"))
  .catch(err => console.log(err));

// Home
app.get("/", (req, res) => {
  res.sendFile("index.html", { root: "." });
});

// Add student
app.post("/add", async (req, res) => {
  let skills = req.body.skills || [];
  if (!Array.isArray(skills)) skills = [skills];

  await student.create({
    rollno: req.body.rollno,
    name: req.body.name,
    phoneno: req.body.phoneno || null,
    skills
  });

  res.redirect("/");
});

// Update student
app.post("/update", async (req, res) => {
  let skills = req.body.skills || [];
  if (!Array.isArray(skills)) skills = [skills];

  await student.findOneAndUpdate(
    { rollno: req.body.rollno },
    { name: req.body.name, phoneno: req.body.phoneno || null, skills }
  );

  res.redirect("/");
});

// Display by roll number
app.post("/display", async (req, res) => {
  try {
    const s = await student.findOne({ rollNumber: req.body.rollNumber });
    res.send(s || "Not Found");
  } catch (err) {
    res.send("Error: " + err);
  }
});

// Search by skill (regex)
app.post("/skill", async (req, res) => {
  const pattern = new RegExp(req.body.skill, "i");
  const students = await student.find({ skills: { $regex: pattern } });
  res.send(students);
});

// Day scholars (no phone)
app.get("/dayscholar", async (req, res) => {
  const students = await student.find({ phoneno: null });
  res.send(students);
});

app.listen(3000, () => console.log("Server running on 3000"));
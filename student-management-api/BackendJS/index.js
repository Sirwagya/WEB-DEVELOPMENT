import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import StudentModel from "./db/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
// import forgotRouter from "./routes/forgot.js";
// import resetPassRouter from "./routes/resetPass.js";

mongoose.connect("mongodb://127.0.0.1:27017/students").then(() => {
  console.log("Connected to MongoDB");
});

let app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
// app.use(forgotRouter);
// app.use(resetPassRouter);


app.post("/students/signUp", async (req, res) => {
  try {
    let { id, name, age, course, password } = req.body;

    if (!id || !password) {
      return res.status(400).json({ msg: "Student ID and password are required" });
    }

    let uid = await StudentModel.findOne({ id });
    if (uid) {
      return res.status(409).json({ msg: "The student id already exists" });
    }

    let hashedPassword = await bcrypt.hash(password, 10);

    const user = await StudentModel.create({
      id,
      name,
      age,
      password: hashedPassword,
      course,
    });

    res.status(201).json({
      msg: "sign up successful",
      user: user,
    });
  } catch (error) {
    res.status(500).json({ msg: "Error creating student", error: error.message });
  }
});

app.post(["/students/signIn", "/students/signin", "/signin"], async (req, res) => {
  try {
    let { id, password } = req.body;

    if (!id || !password) {
      return res.status(400).json({ msg: "Student ID and password are required" });
    }

    let student = await StudentModel.findOne({ id });
    if (!student) {
      return res.status(404).json({ msg: "Student not found" });
    }

    let isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) {
      return res.status(401).json({ msg: "Password incorrect" });
    }

    let token = jwt.sign(
      { id: student.id, name: student.name },
      "hehehehehe",
      { expiresIn: "1d" }
    );

    res.status(200).json({
      msg: "Sign in successful",
      token: token,
      student: {
        id: student.id,
        name: student.name,
        age: student.age,
        course: student.course,
      },
    });
  } catch (error) {
    res.status(500).json({ msg: "Error signing in", error: error.message });
  }
});

app.get("/students", async (req, res) => {
  try {
    let students = await StudentModel.find();
    res.json({
      students: students,
    });
  } catch (error) {
    res.status(500).json({ msg: "Error fetching students", error: error.message });
  }
});

// Search using :id
app.get("/student/:id", async (req, res) => {
  try {
    let { id } = req.params;
    let student = await StudentModel.findOne({ id });

    if (!student) {
      return res.status(404).send({ msg: "Student not found" });
    }

    res.send(student);
  } catch (error) {
    res.status(500).json({ msg: "Error fetching student", error: error.message });
  }
});


// Search using ?course
app.get("/student", async (req, res) => {
  try {
    const { course } = req.query;
    if (!course) return res.status(400).send({ msg: "Please provide a course" });

    const students = await StudentModel.find({ course });
    res.send(students);
  } catch (error) {
    res.status(500).json({ msg: "Error fetching students", error: error.message });
  }
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

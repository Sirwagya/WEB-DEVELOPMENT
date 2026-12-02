import express from "express";
import cors from "cors";
// import mongoose from "mongoose";
// import StudentModel from "./db/db.js";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";
// import forgotRouter from "./routes/forgot.js";
// import resetPassRouter from "./routes/resetPass.js";

// mongoose.connect("mongodb://127.0.0.1:27017/students").then(() => {
//   console.log("Connected to MongoDB");
// });

let app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
// app.use(forgotRouter);
// app.use(resetPassRouter);

app.post("/user", (req,res)=>{
  try {
    let {name , email} = req.body;
    console.log ({
      name,
      email
    })
    res.status(200).json({
      msg : "Successful"
    })
  }
  catch {
    console.log("error hua kuch");
  }
})


const PORT = process.env.PORT || 3000;

app.listen(PORT, (err) => {
  if (err) {
    console.error(`Error starting server on port ${PORT}:`, err.message);
    return;
  }
  console.log(`Server is running on port ${PORT}`);
});

import mongoose from "mongoose";

let student = new mongoose.Schema({
  id : Number,
  name: String,
  age: Number,
  password: String,
  course: String,
  resetToken: String,
  resetTokenExpiry: Date
});

let StudentModel = mongoose.model("student", student);

export default StudentModel;

import bcrypt from "bcryptjs";
import User from "../models/User.js";

// Admin creates a student
export const createStudent = async (req, res) => {
  try {
    const { name, email, password, rollNumber, department, year } = req.body;

    if (!name || !email || !password || !rollNumber) {
      return res
        .status(400)
        .json({ message: "Name, email, password and roll number are required" });
    }

    const existing = await User.findOne({
      $or: [{ email }, { rollNumber }],
    });
    if (existing) {
      return res
        .status(400)
        .json({ message: "Email or roll number already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const student = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "student",
      rollNumber,
      department,
      year,
    });

    res.status(201).json(student);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all students
export const getStudents = async (req, res) => {
  try {
    const students = await User.find({ role: "student" }).select("-password");
    res.json(students);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get one student by id
export const getStudentById = async (req, res) => {
  try {
    const student = await User.findOne({
      _id: req.params.id,
      role: "student",
    }).select("-password");

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Update student
export const updateStudent = async (req, res) => {
  try {
    const { name, email, rollNumber, department, year } = req.body;
    const student = await User.findOne({
      _id: req.params.id,
      role: "student",
    });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    student.name = name || student.name;
    student.email = email || student.email;
    student.rollNumber = rollNumber || student.rollNumber;
    student.department = department || student.department;
    student.year = year || student.year;

    await student.save();
    res.json(student);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Delete student
export const deleteStudent = async (req, res) => {
  try {
    const student = await User.findOneAndDelete({
      _id: req.params.id,
      role: "student",
    });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({ message: "Student deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


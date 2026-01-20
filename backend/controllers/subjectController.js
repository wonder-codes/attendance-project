import Subject from "../models/Subject.js";

// Create subject
export const createSubject = async (req, res) => {
  try {
    const { name, code, department, year } = req.body;

    if (!name || !code) {
      return res.status(400).json({ message: "Name and code are required" });
    }

    const existing = await Subject.findOne({ code });
    if (existing) {
      return res.status(400).json({ message: "Subject code already exists" });
    }

    const subject = await Subject.create({
      name,
      code,
      department,
      year,
      teacher: req.user._id,
    });

    res.status(201).json(subject);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all subjects
export const getSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find().populate("teacher", "name email");
    res.json(subjects);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Update subject
export const updateSubject = async (req, res) => {
  try {
    const { name, department, year } = req.body;
    const subject = await Subject.findById(req.params.id);

    if (!subject) {
      return res.status(404).json({ message: "Subject not found" });
    }

    subject.name = name || subject.name;
    subject.department = department || subject.department;
    subject.year = year || subject.year;

    await subject.save();
    res.json(subject);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Delete subject
export const deleteSubject = async (req, res) => {
  try {
    const subject = await Subject.findByIdAndDelete(req.params.id);
    if (!subject) {
      return res.status(404).json({ message: "Subject not found" });
    }
    res.json({ message: "Subject deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


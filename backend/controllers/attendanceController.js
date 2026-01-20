import Attendance from "../models/Attendance.js";

// Mark attendance for a student for a given subject and date
export const markAttendance = async (req, res) => {
  try {
    const { studentId, subjectId, date, status } = req.body;

    if (!studentId || !subjectId || !date || !status) {
      return res
        .status(400)
        .json({ message: "Student, subject, date and status are required" });
    }

    const attendanceDate = new Date(date);

    const attendance = await Attendance.create({
      student: studentId,
      subject: subjectId,
      date: attendanceDate,
      status,
    });

    res.status(201).json(attendance);
  } catch (error) {
    // Duplicate key error => attendance already exists for that day
    if (error.code === 11000) {
      return res
        .status(400)
        .json({ message: "Attendance for this student and date already exists" });
    }

    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Update attendance record
export const updateAttendance = async (req, res) => {
  try {
    const { status } = req.body;
    const attendance = await Attendance.findById(req.params.id);

    if (!attendance) {
      return res.status(404).json({ message: "Attendance not found" });
    }

    attendance.status = status || attendance.status;
    await attendance.save();

    res.json(attendance);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get attendance records for a subject and date
export const getAttendanceBySubjectAndDate = async (req, res) => {
  try {
    const { subjectId, date } = req.query;

    const query = {};
    if (subjectId) query.subject = subjectId;
    if (date) query.date = new Date(date);

    const records = await Attendance.find(query)
      .populate("student", "name rollNumber")
      .populate("subject", "name code");

    res.json(records);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get personal attendance for a student (for student dashboard)
export const getStudentAttendanceSummary = async (req, res) => {
  try {
    const studentId = req.user._id;

    const records = await Attendance.find({ student: studentId }).populate(
      "subject",
      "name code"
    );

    // Calculate subject-wise totals and percentages
    const summaryMap = {};

    records.forEach((rec) => {
      const subjId = rec.subject._id.toString();
      if (!summaryMap[subjId]) {
        summaryMap[subjId] = {
          subjectId: subjId,
          subjectName: rec.subject.name,
          subjectCode: rec.subject.code,
          totalClasses: 0,
          presentCount: 0,
        };
      }
      summaryMap[subjId].totalClasses += 1;
      if (rec.status === "Present") {
        summaryMap[subjId].presentCount += 1;
      }
    });

    const summary = Object.values(summaryMap).map((item) => ({
      ...item,
      percentage:
        item.totalClasses === 0
          ? 0
          : Math.round((item.presentCount / item.totalClasses) * 100),
    }));

    res.json({ records, summary });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


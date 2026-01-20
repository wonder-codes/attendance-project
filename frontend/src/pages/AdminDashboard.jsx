import { useEffect, useState } from "react";
import api from "../services/api.js";
import toast from "react-hot-toast";
import {
  Users,
  BookOpen,
  CheckCircle2,
  XCircle,
  Plus,
  UserPlus,
  GraduationCap,
} from "lucide-react";
import { CardSkeleton, TableSkeleton } from "../components/Skeleton.jsx";

const AdminDashboard = () => {
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedDate, setSelectedDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [attendanceStatus, setAttendanceStatus] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoadingData, setIsLoadingData] = useState(true);

  // Simple forms state
  const [newStudent, setNewStudent] = useState({
    name: "",
    email: "",
    password: "",
    rollNumber: "",
    department: "",
    year: "",
  });
  const [newSubject, setNewSubject] = useState({
    name: "",
    code: "",
    department: "",
    year: "",
  });

  const fetchInitialData = async () => {
    setIsLoadingData(true);
    try {
      const [studentsRes, subjectsRes] = await Promise.all([
        api.get("/students"),
        api.get("/subjects"),
      ]);
      setStudents(studentsRes.data);
      setSubjects(subjectsRes.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load data");
      setError("Failed to load data");
    } finally {
      setIsLoadingData(false);
    }
  };

  useEffect(() => {
    fetchInitialData();
  }, []);

  const handleCreateStudent = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      const res = await api.post("/students", newStudent);
      setStudents((prev) => [...prev, res.data]);
      setNewStudent({
        name: "",
        email: "",
        password: "",
        rollNumber: "",
        department: "",
        year: "",
      });
      toast.success("Student created successfully!");
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Failed to create student";
      toast.error(errorMsg);
      setError(errorMsg);
    }
  };

  const handleCreateSubject = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      const res = await api.post("/subjects", newSubject);
      setSubjects((prev) => [...prev, res.data]);
      setNewSubject({
        name: "",
        code: "",
        department: "",
        year: "",
      });
      toast.success("Subject created successfully!");
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Failed to create subject";
      toast.error(errorMsg);
      setError(errorMsg);
    }
  };

  const toggleAttendance = (studentId, status) => {
    setAttendanceStatus((prev) => ({
      ...prev,
      [studentId]: status,
    }));
  };

  const handleSubmitAttendance = async (e) => {
    e.preventDefault();
    if (!selectedSubject) {
      toast.error("Please select a subject");
      return;
    }
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const entries = Object.entries(attendanceStatus);
      let saved = 0;
      for (const [studentId, status] of entries) {
        if (!status) continue;
        await api.post("/attendance", {
          studentId,
          subjectId: selectedSubject,
          date: selectedDate,
          status,
        });
        saved++;
      }
      if (saved > 0) {
        toast.success(`Attendance saved for ${saved} student(s)`);
        setAttendanceStatus({});
      } else {
        toast.error("Please mark at least one student");
      }
    } catch (err) {
      const errorMsg =
        err.response?.data?.message || "Failed to save attendance";
      toast.error(errorMsg);
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  if (isLoadingData) {
    return (
      <div className="min-h-[calc(100vh-64px)] bg-slate-50 p-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6">
            <div className="h-8 w-64 animate-pulse rounded-lg bg-slate-200 mb-2" />
            <div className="h-4 w-96 animate-pulse rounded-lg bg-slate-200" />
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <CardSkeleton />
            <CardSkeleton />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 p-6">
      <div className="mx-auto max-w-6xl">
        {/* Header with gradient */}
        <header className="mb-6 flex flex-col justify-between gap-4 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 p-6 text-white shadow-lg md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              Admin Dashboard
            </h2>
            <p className="mt-1 text-sm text-blue-100">
              Manage students, subjects, and mark attendance efficiently
            </p>
          </div>
          <div className="flex gap-4">
            <div className="rounded-xl bg-white/10 backdrop-blur px-4 py-3">
              <div className="flex items-center gap-2 text-xs font-medium text-blue-100">
                <Users className="h-4 w-4" />
                Students
              </div>
              <div className="mt-1 text-2xl font-bold">{students.length}</div>
            </div>
            <div className="rounded-xl bg-white/10 backdrop-blur px-4 py-3">
              <div className="flex items-center gap-2 text-xs font-medium text-blue-100">
                <BookOpen className="h-4 w-4" />
                Subjects
              </div>
              <div className="mt-1 text-2xl font-bold">{subjects.length}</div>
            </div>
          </div>
        </header>

        {/* Error/Success Messages */}
        {(message || error) && (
          <div className="mb-6 text-xs">
            {message && (
              <div className="mb-2 rounded-md bg-emerald-50 px-3 py-2 text-emerald-700 ring-1 ring-emerald-100">
                {message}
              </div>
            )}
            {error && (
              <div className="mb-2 rounded-md bg-red-50 px-3 py-2 text-red-700 ring-1 ring-red-100">
                {error}
              </div>
            )}
          </div>
        )}

        {/* Forms Grid */}
        <div className="mb-6 grid gap-6 md:grid-cols-2">
          {/* Add Student Card */}
          <section className="rounded-2xl bg-white/80 p-5 shadow-sm ring-1 ring-slate-200 backdrop-blur">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="rounded-lg bg-blue-100 p-2">
                  <UserPlus className="h-4 w-4 text-blue-600" />
                </div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Add Student
                </h3>
              </div>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-500">
                New
              </span>
            </div>
            <form
              onSubmit={handleCreateStudent}
              className="grid grid-cols-1 gap-3 text-xs"
            >
              <input
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-100"
                placeholder="Full name"
                value={newStudent.name}
                onChange={(e) =>
                  setNewStudent({ ...newStudent, name: e.target.value })
                }
                required
              />
              <input
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-100"
                placeholder="Email"
                type="email"
                value={newStudent.email}
                onChange={(e) =>
                  setNewStudent({ ...newStudent, email: e.target.value })
                }
                required
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-100"
                  placeholder="Password"
                  type="password"
                  value={newStudent.password}
                  onChange={(e) =>
                    setNewStudent({ ...newStudent, password: e.target.value })
                  }
                  required
                />
                <input
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-100"
                  placeholder="Roll number"
                  value={newStudent.rollNumber}
                  onChange={(e) =>
                    setNewStudent({
                      ...newStudent,
                      rollNumber: e.target.value,
                    })
                  }
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-100"
                  placeholder="Department (e.g. CSE)"
                  value={newStudent.department}
                  onChange={(e) =>
                    setNewStudent({
                      ...newStudent,
                      department: e.target.value,
                    })
                  }
                />
                <input
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-100"
                  placeholder="Year (e.g. 2nd)"
                  value={newStudent.year}
                  onChange={(e) =>
                    setNewStudent({ ...newStudent, year: e.target.value })
                  }
                />
              </div>
              <div className="mt-1 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm transition hover:bg-blue-700"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Save Student
                </button>
              </div>
            </form>
          </section>

          {/* Add Subject Card */}
          <section className="rounded-2xl bg-white/80 p-5 shadow-sm ring-1 ring-slate-200 backdrop-blur">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="rounded-lg bg-indigo-100 p-2">
                  <GraduationCap className="h-4 w-4 text-indigo-600" />
                </div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Add Subject
                </h3>
              </div>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-500">
                New
              </span>
            </div>
            <form
              onSubmit={handleCreateSubject}
              className="grid grid-cols-1 gap-3 text-xs"
            >
              <input
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-100"
                placeholder="Subject name"
                value={newSubject.name}
                onChange={(e) =>
                  setNewSubject({ ...newSubject, name: e.target.value })
                }
                required
              />
              <input
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-100"
                placeholder="Code (e.g. CS101)"
                value={newSubject.code}
                onChange={(e) =>
                  setNewSubject({ ...newSubject, code: e.target.value })
                }
                required
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-100"
                  placeholder="Department"
                  value={newSubject.department}
                  onChange={(e) =>
                    setNewSubject({
                      ...newSubject,
                      department: e.target.value,
                    })
                  }
                />
                <input
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-100"
                  placeholder="Year"
                  value={newSubject.year}
                  onChange={(e) =>
                    setNewSubject({ ...newSubject, year: e.target.value })
                  }
                />
              </div>
              <div className="mt-1 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm transition hover:bg-indigo-700"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Save Subject
                </button>
              </div>
            </form>
          </section>
        </div>

        {/* Attendance Section */}
        <section className="rounded-2xl bg-white/80 p-5 shadow-sm ring-1 ring-slate-200 backdrop-blur">
          <div className="mb-4 flex flex-col justify-between gap-3 md:flex-row md:items-center">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-emerald-100 p-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Mark Attendance (Date-wise)
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Select a subject and date, then quickly mark each student as
                  present or absent.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <select
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-100"
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                required
              >
                <option value="">Select subject</option>
                {subjects.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.name} ({s.code})
                  </option>
                ))}
              </select>
              <input
                type="date"
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-100"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                required
              />
            </div>
          </div>

          <form onSubmit={handleSubmitAttendance} className="space-y-4 text-xs">
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <div className="max-h-[340px] overflow-auto">
                <table className="min-w-full border-separate border-spacing-0 text-xs">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="sticky top-0 border-b border-slate-200 px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                        Roll
                      </th>
                      <th className="sticky top-0 border-b border-slate-200 px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                        Name
                      </th>
                      <th className="sticky top-0 border-b border-slate-200 px-3 py-2 text-center text-[11px] font-semibold uppercase tracking-wide text-emerald-600">
                        Present
                      </th>
                      <th className="sticky top-0 border-b border-slate-200 px-3 py-2 text-center text-[11px] font-semibold uppercase tracking-wide text-rose-600">
                        Absent
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {students.map((stu, idx) => (
                      <tr
                        key={stu._id}
                        className={
                          idx % 2 === 0 ? "bg-white" : "bg-slate-50/50"
                        }
                      >
                        <td className="border-b border-slate-100 px-3 py-2 text-slate-800">
                          {stu.rollNumber}
                        </td>
                        <td className="border-b border-slate-100 px-3 py-2 text-slate-700">
                          {stu.name}
                        </td>
                        <td className="border-b border-slate-100 px-3 py-2 text-center">
                          <input
                            type="radio"
                            className="h-3.5 w-3.5 text-emerald-600 focus:ring-emerald-500"
                            name={`att-${stu._id}`}
                            checked={attendanceStatus[stu._id] === "Present"}
                            onChange={() =>
                              toggleAttendance(stu._id, "Present")
                            }
                          />
                        </td>
                        <td className="border-b border-slate-100 px-3 py-2 text-center">
                          <input
                            type="radio"
                            className="h-3.5 w-3.5 text-rose-600 focus:ring-rose-500"
                            name={`att-${stu._id}`}
                            checked={attendanceStatus[stu._id] === "Absent"}
                            onChange={() => toggleAttendance(stu._id, "Absent")}
                          />
                        </td>
                      </tr>
                    ))}
                    {students.length === 0 && (
                      <tr>
                        <td
                          className="px-3 py-4 text-center text-slate-500"
                          colSpan={4}
                        >
                          <div className="flex flex-col items-center gap-2 py-4">
                            <Users className="h-8 w-8 text-slate-300" />
                            <span>No students yet. Add some using the form above.</span>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Saving...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Save Attendance
                  </>
                )}
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
};

export default AdminDashboard;

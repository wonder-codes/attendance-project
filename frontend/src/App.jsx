import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar.jsx";
import Navbar from "./components/Navbar.jsx";
import Toaster from "./components/Toaster.jsx";

import LoginPage from "./pages/LoginPage.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import StudentDashboard from "./pages/StudentDashboard.jsx";

import StudentsPage from "./pages/admin/StudentsPage.jsx";
import SubjectsPage from "./pages/admin/SubjectsPage.jsx";
import AttendancePage from "./pages/admin/AttendancePage.jsx";
import ReportsPage from "./pages/admin/ReportsPage.jsx";

const PrivateRoute = ({ children, allowedRoles }) => {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

const App = () => {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const showSidebar = user && ["admin", "student"].includes(user.role);

  return (
    <div className="min-h-screen bg-slate-50">
      <Toaster />

      {showSidebar && <Sidebar />}

      <div className={showSidebar ? "lg:ml-64" : ""}>
        {showSidebar && <Navbar />}

        <main className={showSidebar ? "min-h-[calc(100vh-64px)]" : ""}>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<LoginPage />} />

            {/* Admin routes */}
            <Route
              path="/admin"
              element={
                <PrivateRoute allowedRoles={["admin"]}>
                  <AdminDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/students"
              element={
                <PrivateRoute allowedRoles={["admin"]}>
                  <StudentsPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/subjects"
              element={
                <PrivateRoute allowedRoles={["admin"]}>
                  <SubjectsPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/attendance"
              element={
                <PrivateRoute allowedRoles={["admin"]}>
                  <AttendancePage />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/reports"
              element={
                <PrivateRoute allowedRoles={["admin"]}>
                  <ReportsPage />
                </PrivateRoute>
              }
            />

            {/* Student route */}
            <Route
              path="/student"
              element={
                <PrivateRoute allowedRoles={["student"]}>
                  <StudentDashboard />
                </PrivateRoute>
              }
            />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default App;

import { useNavigate } from "react-router-dom";
import { LogOut, Bell, Settings } from "lucide-react";
import toast from "react-hot-toast";

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.success("Logged out successfully");
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur-lg">
      <div className="ml-64 flex h-16 items-center justify-between px-6 lg:ml-64">
        <div className="flex-1" />
        <div className="flex items-center gap-3">
          <button className="relative rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900">
            <Bell className="h-5 w-5" />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
          </button>
          <button className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900">
            <Settings className="h-5 w-5" />
          </button>
          {user && (
            <div className="ml-2 flex items-center gap-3 border-l border-slate-200 pl-3">
              <div className="flex flex-col text-right">
                <span className="text-sm font-medium text-slate-900">
                  {user.name}
                </span>
                <span className="text-xs text-slate-500">
                  {user.role === "admin" ? "Admin" : "Student"}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-600"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

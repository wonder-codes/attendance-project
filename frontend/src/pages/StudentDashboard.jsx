import { useEffect, useState } from "react";
import api from "../services/api.js";
import { CardSkeleton } from "../components/Skeleton.jsx";
import { TrendingUp, BookOpen, Calendar, CheckCircle2 } from "lucide-react";

const StudentDashboard = () => {
  const [summary, setSummary] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get("/attendance/student/me");
        setSummary(res.data.summary || []);
      } catch (err) {
        setError("Failed to load attendance");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-64px)] bg-slate-50 p-6">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6">
            <div className="h-8 w-64 animate-pulse rounded-lg bg-slate-200 mb-2" />
            <div className="h-4 w-96 animate-pulse rounded-lg bg-slate-200" />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
          </div>
        </div>
      </div>
    );
  }

  const bestSubject = summary.reduce(
    (best, s) => (s.percentage > (best?.percentage ?? -1) ? s : best),
    null
  );

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 p-6">
      <div className="mx-auto max-w-5xl">
        {/* Header with gradient */}
        <header className="mb-6 flex flex-col justify-between gap-4 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 p-6 text-white shadow-lg md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              My Attendance
            </h2>
            <p className="mt-1 text-sm text-emerald-100">
              Track your attendance across all subjects
            </p>
          </div>
          {summary.length > 0 && (
            <div className="flex gap-4">
              <div className="rounded-xl bg-white/10 backdrop-blur px-4 py-3">
                <div className="flex items-center gap-2 text-xs font-medium text-emerald-100">
                  <BookOpen className="h-4 w-4" />
                  Subjects
                </div>
                <div className="mt-1 text-2xl font-bold">{summary.length}</div>
              </div>
              <div className="rounded-xl bg-white/10 backdrop-blur px-4 py-3">
                <div className="flex items-center gap-2 text-xs font-medium text-emerald-100">
                  <TrendingUp className="h-4 w-4" />
                  Best
                </div>
                <div className="mt-1 text-2xl font-bold">
                  {bestSubject?.percentage ?? 0}%
                </div>
              </div>
            </div>
          )}
        </header>

        {error && (
          <div className="mb-6 rounded-md bg-red-50 px-3 py-2 text-xs text-red-700 ring-1 ring-red-100">
            {error}
          </div>
        )}

        {/* Subject Cards Grid */}
        {summary.length > 0 ? (
          <section className="grid gap-4 md:grid-cols-3">
            {summary.map((item) => {
              const percentageColor =
                item.percentage >= 75
                  ? "emerald"
                  : item.percentage >= 50
                  ? "amber"
                  : "rose";
              const percentageBgColor = {
                emerald: "bg-emerald-500",
                amber: "bg-amber-400",
                rose: "bg-rose-500",
              }[percentageColor];

              return (
                <div
                  key={item.subjectId}
                  className="group flex flex-col justify-between rounded-2xl bg-white/80 p-5 shadow-sm ring-1 ring-slate-200 backdrop-blur transition-all hover:shadow-md hover:ring-slate-300"
                >
                  <div>
                    <div className="mb-3 flex items-start justify-between">
                      <div className="flex-1">
                        <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
                          {item.subjectCode}
                        </div>
                        <div className="mt-1 text-sm font-semibold text-slate-900">
                          {item.subjectName}
                        </div>
                      </div>
                      <div
                        className={`rounded-full p-1.5 ${
                          item.percentage >= 75
                            ? "bg-emerald-100"
                            : item.percentage >= 50
                            ? "bg-amber-100"
                            : "bg-rose-100"
                        }`}
                      >
                        <CheckCircle2
                          className={`h-4 w-4 ${
                            item.percentage >= 75
                              ? "text-emerald-600"
                              : item.percentage >= 50
                              ? "text-amber-600"
                              : "text-rose-600"
                          }`}
                        />
                      </div>
                    </div>

                    <div className="mb-3 grid grid-cols-3 gap-2 text-xs">
                      <div>
                        <div className="text-[11px] text-slate-500">
                          Total
                        </div>
                        <div className="mt-0.5 text-sm font-semibold text-slate-900">
                          {item.totalClasses}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-slate-500">
                          Present
                        </div>
                        <div className="mt-0.5 text-sm font-semibold text-emerald-600">
                          {item.presentCount}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[11px] text-slate-500">%</div>
                        <div className="mt-0.5 text-sm font-bold text-slate-900">
                          {item.percentage}%
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${percentageBgColor}`}
                      style={{ width: `${Math.min(item.percentage, 100)}%` }}
                    />
                  </div>

                  {/* Status Badge */}
                  <div className="mt-3 flex items-center justify-between">
                    <span
                      className={`text-[10px] font-medium uppercase tracking-wide ${
                        item.percentage >= 75
                          ? "text-emerald-600"
                          : item.percentage >= 50
                          ? "text-amber-600"
                          : "text-rose-600"
                      }`}
                    >
                      {item.percentage >= 75
                        ? "Excellent"
                        : item.percentage >= 50
                        ? "Good"
                        : "Needs Improvement"}
                    </span>
                  </div>
                </div>
              );
            })}
          </section>
        ) : (
          <div className="rounded-2xl bg-white/80 px-6 py-12 text-center shadow-sm ring-1 ring-slate-200">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
              <Calendar className="h-8 w-8 text-slate-400" />
            </div>
            <h3 className="mb-2 text-sm font-semibold text-slate-900">
              No attendance records yet
            </h3>
            <p className="text-xs text-slate-600">
              Once your teacher starts marking attendance, your subject-wise
              summary will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;

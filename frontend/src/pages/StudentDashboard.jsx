import { useEffect, useState } from "react";
import api from "../services/api.js";
import CardSkeleton from "../components/Skeleton.jsx";
import { TrendingUp, BookOpen, Calendar, CheckCircle2 } from "lucide-react";

const StudentDashboard = () => {
  const [summary, setSummary] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get("/attendance/student/me");

        // SAFETY: ensure array
        if (Array.isArray(res.data?.summary)) {
          setSummary(res.data.summary);
        } else {
          setSummary([]);
        }
      } catch (err) {
        setError("Failed to load attendance");
        setSummary([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // SAFETY: prevent reduce crash
  const bestSubject =
    Array.isArray(summary) && summary.length > 0
      ? summary.reduce((best, s) =>
          s.percentage > (best?.percentage ?? -1) ? s : best,
        )
      : null;

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-64px)] bg-slate-50 p-6">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6">
            <div className="mb-2 h-8 w-64 animate-pulse rounded-lg bg-slate-200" />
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

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 p-6">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <header className="mb-6 flex flex-col justify-between gap-4 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 p-6 text-white shadow-lg md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold">My Attendance</h2>
            <p className="mt-1 text-sm text-emerald-100">
              Track your attendance across all subjects
            </p>
          </div>

          {summary.length > 0 && (
            <div className="flex gap-4">
              <div className="rounded-xl bg-white/10 px-4 py-3 backdrop-blur">
                <div className="flex items-center gap-2 text-xs text-emerald-100">
                  <BookOpen className="h-4 w-4" />
                  Subjects
                </div>
                <div className="mt-1 text-2xl font-bold">{summary.length}</div>
              </div>

              <div className="rounded-xl bg-white/10 px-4 py-3 backdrop-blur">
                <div className="flex items-center gap-2 text-xs text-emerald-100">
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

        {summary.length > 0 ? (
          <section className="grid gap-4 md:grid-cols-3">
            {summary.map((item) => {
              const percentageBg =
                item.percentage >= 75
                  ? "bg-emerald-500"
                  : item.percentage >= 50
                    ? "bg-amber-400"
                    : "bg-rose-500";

              return (
                <div
                  key={item.subjectId}
                  className="flex flex-col justify-between rounded-2xl bg-white/80 p-5 shadow-sm ring-1 ring-slate-200 backdrop-blur"
                >
                  <div>
                    <div className="mb-3 flex justify-between">
                      <div>
                        <div className="text-xs uppercase text-slate-500">
                          {item.subjectCode}
                        </div>
                        <div className="text-sm font-semibold">
                          {item.subjectName}
                        </div>
                      </div>
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div>
                        <div className="text-slate-500">Total</div>
                        <div className="font-semibold">{item.totalClasses}</div>
                      </div>
                      <div>
                        <div className="text-slate-500">Present</div>
                        <div className="font-semibold text-emerald-600">
                          {item.presentCount}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-slate-500">%</div>
                        <div className="font-bold">{item.percentage}</div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 h-2 rounded-full bg-slate-100">
                    <div
                      className={`h-2 rounded-full ${percentageBg}`}
                      style={{ width: `${Math.min(item.percentage, 100)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </section>
        ) : (
          <div className="rounded-2xl bg-white p-12 text-center ring-1 ring-slate-200">
            <Calendar className="mx-auto mb-4 h-8 w-8 text-slate-400" />
            <p className="text-sm text-slate-600">No attendance records yet</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;

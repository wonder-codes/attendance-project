const Skeleton = ({ className = "" }) => {
  return (
    <div
      className={`animate-pulse rounded-lg bg-slate-200 ${className}`}
      aria-hidden="true"
    />
  );
};

export const CardSkeleton = () => (
  <div className="rounded-2xl bg-white/80 p-5 shadow-sm ring-1 ring-slate-200">
    <Skeleton className="h-4 w-24 mb-3" />
    <Skeleton className="h-8 w-16" />
  </div>
);

export const TableSkeleton = ({ rows = 5 }) => (
  <div className="rounded-xl border border-slate-200 overflow-hidden">
    <div className="bg-slate-50 p-3">
      <Skeleton className="h-4 w-full" />
    </div>
    <div className="divide-y divide-slate-100">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="p-3 flex items-center gap-4">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 flex-1" />
          <Skeleton className="h-4 w-16" />
        </div>
      ))}
    </div>
  </div>
);

export default Skeleton;

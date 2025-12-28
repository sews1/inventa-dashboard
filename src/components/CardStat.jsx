export default function CardStat({ title, value }) {
  return (
    <div className="relative bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-all duration-200">
      
      {/* Accent line */}
      <div className="absolute top-0 left-0 h-1 w-full rounded-t-2xl bg-indigo-500" />

      <p className="text-sm font-medium text-slate-500 mb-1">
        {title}
      </p>

      <h2 className="text-2xl font-semibold text-slate-800 tracking-tight">
        {value}
      </h2>
    </div>
  );
}

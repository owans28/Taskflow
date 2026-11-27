
export default function Header() {
  return (
<header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 sm:px-8 py-5">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Dashboard
        </h2>

        <p className="text-sm text-slate-500 mt-1">
          Welcome back! Here's your task overview.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
          A
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-800">
            Admin
          </p>

          <p className="text-xs text-slate-500">
            Team Member
          </p>
        </div>
      </div>

    </header>
  );
}

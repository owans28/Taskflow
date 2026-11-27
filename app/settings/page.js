
import Link from "next/link";

export default function Settings() {

  return (

    <main className="min-h-screen bg-slate-100 p-8">

      <Link
        href="/"
        className="text-blue-600 hover:underline"
      >
        ← Back to Dashboard
      </Link>

      <h1 className="text-3xl font-bold text-slate-900 mt-6 mb-2">
        Settings
      </h1>

      <p className="text-slate-500 mb-8">
        Manage your TaskFlow preferences.
      </p>

      {/* Profile Settings */}
      <div className="bg-white rounded-xl p-6 shadow-sm mb-6">

        <h2 className="text-lg font-bold text-slate-900 mb-4">
          Profile Settings
        </h2>

        <div className="flex items-center gap-4">

          <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-xl font-bold">
            A
          </div>

          <div>
            <h3 className="font-semibold text-slate-800">
              Admin
            </h3>

            <p className="text-sm text-slate-500">
              Team Member
            </p>
          </div>

        </div>

      </div>

      {/* Application Settings */}
      <div className="bg-white rounded-xl p-6 shadow-sm mb-6">

        <h2 className="text-lg font-bold text-slate-900 mb-4">
          Application Settings
        </h2>

        <div className="border-b border-slate-100 py-4">
          <h3 className="font-medium text-slate-800">
            Application Name
          </h3>

          <p className="text-sm text-slate-500 mt-1">
            TaskFlow
          </p>
        </div>

        <div className="border-b border-slate-100 py-4">
          <h3 className="font-medium text-slate-800">
            Data Storage
          </h3>

          <p className="text-sm text-slate-500 mt-1">
            Browser LocalStorage
          </p>
        </div>

        <div className="py-4">
          <h3 className="font-medium text-slate-800">
            Version
          </h3>

          <p className="text-sm text-slate-500 mt-1">
            Version 1.0.0
          </p>
        </div>

      </div>

      {/* About */}
      <div className="bg-white rounded-xl p-6 shadow-sm">

        <h2 className="text-lg font-bold text-slate-900 mb-3">
          About TaskFlow
        </h2>

        <p className="text-sm text-slate-500 leading-6">
          TaskFlow helps you organize your daily activities,
          manage your tasks, monitor progress and stay productive 
          However if your not admin LEAVE HERE NOW!!!.
        </p>

      </div>

    </main>

  );

}

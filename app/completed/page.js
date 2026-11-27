
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Completed() {

  const [tasks, setTasks] = useState([]);

  // Load tasks from LocalStorage
  useEffect(() => {

    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }

  }, []);

  // Get only completed tasks
  const completedTasks = tasks.filter(
    (task) => task.completed === true
  );

  return (

    <main className="min-h-screen bg-slate-100 p-8">

      <Link
        href="/"
        className="text-blue-600 hover:underline"
      >
        ← Back to Dashboard
      </Link>

      <h1 className="text-3xl font-bold text-slate-900 mt-6 mb-2">
        Completed Tasks
      </h1>

      <p className="text-slate-500 mb-8">
        Here are all the tasks you have completed.
      </p>

      <div className="bg-white rounded-xl p-6 shadow-sm">

        <div className="mb-6">
          <p className="text-sm text-slate-500">
            Total Completed
          </p>

          <h2 className="text-3xl font-bold text-green-600 mt-1">
            {completedTasks.length}
          </h2>
        </div>

        {completedTasks.length === 0 ? (

          <p className="text-slate-500 text-center py-8">
            You haven't completed any tasks yet.
          </p>

        ) : (

          <div className="space-y-4">

            {completedTasks.map((task) => (

              <div
                key={task.id}
                className="border border-slate-200 rounded-lg p-4"
              >

                <div className="flex items-center gap-3">

                  <span className="text-green-600 text-xl">
                    ✓
                  </span>

                  <div>
                    <h2 className="font-semibold text-slate-800 line-through">
                      {task.title}
                    </h2>

                    <p className="text-sm text-slate-500 mt-1">
                      {task.description || "No description provided"}
                    </p>
                  </div>

                </div>

                <p className="text-sm text-green-600 mt-3">
                  Completed
                </p>

              </div>

            ))}

          </div>

        )}

      </div>

    </main>

  );
}

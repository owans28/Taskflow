
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function MyTasks() {

  const [tasks, setTasks] = useState([]);

  // Get saved tasks from LocalStorage
  useEffect(() => {

    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }

  }, []);

  return (

    <main className="min-h-screen bg-slate-100 p-8">

      <Link
        href="/"
        className="text-blue-600 hover:underline"
      >
        ← Back to Dashboard
      </Link>

      <h1 className="text-3xl font-bold text-slate-900 mt-6 mb-2">
        My Tasks
      </h1>

      <p className="text-slate-500 mb-8">
        View and manage all your tasks.
      </p>

      <div className="bg-white rounded-xl p-6 shadow-sm">

        {tasks.length === 0 ? (

          <p className="text-slate-500 text-center py-8">
            No tasks available.
          </p>

        ) : (

          <div className="space-y-4">

            {tasks.map((task) => (

              <div
                key={task.id}
                className="border border-slate-200 rounded-lg p-4"
              >

                <h2 className="font-semibold text-slate-800">
                  {task.title}
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  {task.description || "No description provided"}
                </p>

                <p className={`text-sm mt-2 ${
                  task.completed
                    ? "text-green-600"
                    : "text-orange-500"
                }`}>
                  {task.completed ? "Completed" : "Pending"}
                </p>

              </div>

            ))}

          </div>

        )}

      </div>

    </main>

  );
}

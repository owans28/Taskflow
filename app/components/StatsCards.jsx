
export default function StatsCards({ tasks }) {

  // Calculate the total number of tasks
  const totalTasks = tasks.length;

  // Count completed tasks
  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  // Calculate pending tasks
  const pendingTasks = totalTasks - completedTasks;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

      {/* Total Tasks */}
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <p className="text-sm text-slate-500">
          Total Tasks
        </p>

        <h2 className="text-3xl font-bold text-slate-900 mt-2">
          {totalTasks}
        </h2>
      </div>

      {/* Pending Tasks */}
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <p className="text-sm text-slate-500">
          Pending Tasks
        </p>

        <h2 className="text-3xl font-bold text-orange-500 mt-2">
          {pendingTasks}
        </h2>
      </div>

      {/* Completed Tasks */}
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <p className="text-sm text-slate-500">
          Completed Tasks
        </p>

        <h2 className="text-3xl font-bold text-green-600 mt-2">
          {completedTasks}
        </h2>
      </div>

    </div>
  );
}

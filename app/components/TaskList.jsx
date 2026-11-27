
export default function TaskList({ tasks, onToggle, onDelete }) {

  return (
    <div className="bg-white rounded-xl shadow-sm mt-8 p-6">

      <h2 className="text-xl font-bold text-slate-900 mb-6">
        My Tasks
      </h2>

      {tasks.length === 0 ? (

        <p className="text-slate-500 text-center py-8">
          No tasks available. Add your first task!
        </p>

      ) : (

        <div className="space-y-4">

          {tasks.map((task) => (

            <div
              key={task.id}
              className="flex items-center justify-between gap-4 border border-slate-200 rounded-lg p-4"
            >

              <div className="flex items-center gap-3">

                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => onToggle(task.id)}
                  className="w-5 h-5 accent-blue-600 cursor-pointer"
                />

                <div>

                  <h3 className={`font-semibold ${
                    task.completed
                      ? "line-through text-slate-400"
                      : "text-slate-800"
                  }`}>
                    {task.title}
                  </h3>

                  <p className="text-sm text-slate-500 mt-1">
                    {task.description || "No description provided"}
                  </p>

                </div>

              </div>

              <button
                onClick={() => onDelete(task.id)}
                className="text-red-500 hover:text-red-700 font-medium text-sm"
              >
                Delete
              </button>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

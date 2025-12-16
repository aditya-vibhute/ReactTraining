import { useState } from "react";

export default function TodoApp() {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (!input.trim()) return;

    setTasks((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: input,
        status: "pending",
      },
    ]);

    setInput("");
  };

  const markDone = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, status: "done" }
          : task
      )
    );

    // remove after animation
    setTimeout(() => {
      setTasks((prev) =>
        prev.filter((task) => task.id !== id)
      );
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-blue-200 flex items-center justify-center">
      <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-semibold text-center mb-6">
          My Tasks
        </h1>

        {/* Input */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="What needs to be done?"
            className="flex-1 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={addTask}
            className="px-5 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
          >
            Add
          </button>
        </div>

        {/* Task List */}
        <ul className="space-y-3">
          {tasks.map((task) => (
            <li
              key={task.id}
              className={`flex items-center justify-between p-4 rounded-xl shadow-sm transition-all duration-500
                ${
                  task.status === "done"
                    ? "opacity-0 scale-95"
                    : "bg-gray-50"
                }
              `}
            >
              <span className="text-gray-800">
                {task.text}
              </span>

              <button
                onClick={() => markDone(task.id)}
                className={`px-4 py-1 rounded-full text-sm font-medium transition
                  ${
                    task.status === "pending"
                      ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
                      : "bg-green-100 text-green-700"
                  }
                `}
              >
                {task.status === "pending"
                  ? "Pending"
                  : "Done"}
              </button>
            </li>
          ))}
        </ul>

        {tasks.length === 0 && (
          <p className="text-center text-gray-400 mt-6">
            🎉 All caught up!
          </p>
        )}
      </div>
    </div>
  );
}


"use client";

import { useState } from "react";

export default function AddTask({ onAdd }) {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) {
      return;
    }

    onAdd({
      title: title,
      description: description,
    });

    setTitle("");
    setDescription("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow-sm p-6 mt-8"
    >
      <h2 className="text-xl font-bold text-slate-900 mb-5">
        Add New Task
      </h2>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">
          Task Title
        </label>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task title"
          className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:border-blue-500"
        />
      </div>

      <div className="mb-5">
        <label className="block text-sm font-medium mb-2">
          Description (Optional)
        </label>

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe your task"
          rows="3"
          className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:border-blue-500"
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        Add Task
      </button>
    </form>
  );
}

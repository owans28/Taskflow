
"use client";

import { useState, useEffect } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatsCards from "./components/StatsCards";
import TaskList from "./components/TaskList";
import AddTask from "./components/AddTask";

export default function Home() {

  // Store our tasks
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Prepare monthly report",
      description: "Compile the department's monthly report.",
      completed: false,
    },
    {
      id: 2,
      title: "Review team performance",
      description: "Review completed activities.",
      completed: true,
    },
    {
      id: 3,
      title: "Organize team meeting",
      description: "Prepare the weekly meeting agenda.",
      completed: false,
    },
  ]);

  // Check if saved tasks have been loaded
  const [isLoaded, setIsLoaded] = useState(false);

  // Load tasks from LocalStorage
  useEffect(() => {

    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }

    setIsLoaded(true);

  }, []);

  // Save tasks to LocalStorage
  useEffect(() => {

    if (isLoaded) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }

  }, [tasks, isLoaded]);

  // Complete or uncomplete a task
  function toggleTask(id) {

    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );

  }

  // Delete a task
  function deleteTask(id) {

    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    );

  }

  // Add a new task
  function addTask(newTask) {

    setTasks((previousTasks) => [
      {
        id: Date.now(),
        ...newTask,
        completed: false,
      },
      ...previousTasks,
    ]);

  }

  return (

<main className="flex flex-col md:flex-row min-h-screen w-full bg-slate-100">      <Sidebar />

<section className="flex-1 min-w-0 w-full">
        <Header />

        <div className="p-4 sm:p-6 lg:p-8">

          <h2 className="text-2xl font-bold text-slate-900 mb-2">
            Your Workspace
          </h2>

          <p className="text-slate-500 mb-8">
            Manage your daily activities and track your progress.
          </p>

          {/* Statistics */}
          <StatsCards tasks={tasks} />

          {/* Add Task */}
          <AddTask onAdd={addTask} />

          {/* Task List */}
          <TaskList
            tasks={tasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />

        </div>

      </section>

    </main>

  );
}

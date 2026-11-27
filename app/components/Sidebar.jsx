
"use client";

import { useState } from "react";
import Link from "next/link";

export default function Sidebar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: "Dashboard", href: "/", icon: "⌂" },
    { name: "My Tasks", href: "/my-tasks", icon: "▤" },
    { name: "Completed", href: "/completed", icon: "✓" },
    { name: "Settings", href: "/settings", icon: "⚙" },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 shrink-0 min-h-screen bg-slate-950 text-white p-6">
        <h1 className="text-2xl font-bold mb-10">
          Task<span className="text-blue-400">Flow</span>
        </h1>

        <nav>
          <p className="text-xs uppercase text-slate-500 mb-4">
            Menu
          </p>

          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="flex items-center gap-3 p-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"
                >
                  <span>{item.icon}</span>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Mobile Navigation */}
      <div className="md:hidden w-full bg-slate-950 text-white">
        <div className="flex items-center justify-between p-4">
          <h1 className="text-2xl font-bold">
            Task<span className="text-blue-400">Flow</span>
          </h1>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white text-2xl px-3 py-1 rounded-lg hover:bg-slate-800"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {menuOpen && (
          <nav className="px-4 pb-4">
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block p-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white"
                  >
                    {item.icon} {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </>
  );
}

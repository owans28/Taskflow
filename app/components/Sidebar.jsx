
import Link from "next/link";

export default function Sidebar() {
 const navItems = [
  { name: "Dashboard", href: "/", icon: "⌂" },
  { name: "My Tasks", href: "/my-tasks", icon: "▤" },
  { name: "Completed", href: "/completed", icon: "✓" },
  { name: "Settings", href: "/settings", icon: "⚙" },
];

  return (
    <aside className="w-64 min-h-screen bg-slate-950 text-white p-6">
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
  );
}
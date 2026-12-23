
import {
  Check,
  Sun,
  CalendarDays,
  ListTodo,
  CheckCircle2,
  Plus,
} from "lucide-react";

const navigation = [
  { name: "Today", icon: Sun },
  { name: "Upcoming", icon: CalendarDays },
  { name: "All tasks", icon: ListTodo },
  { name: "Completed", icon: CheckCircle2 },
];

const lists = [
  { name: "Work", color: "bg-blue-500" },
  { name: "Personal", color: "bg-purple-500" },
  { name: "Errands", color: "bg-orange-500" },
  { name: "Reading list", color: "bg-green-500" },
];

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-60 flex-col border-r border-zinc-200 bg-zinc-50 transition-transform duration-300 lg:static lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center gap-3 px-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-700 text-white">
            <Check size={19} />
          </div>

          <h1 className="text-xl font-bold text-zinc-900">
            TaskFlow
          </h1>
        </div>

        <nav className="mt-6 space-y-1 px-3">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                onClick={onClose}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                  item.name === "All tasks"
                    ? "bg-zinc-200 font-semibold text-zinc-900"
                    : "text-zinc-600 hover:bg-zinc-100"
                }`}
              >
                <Icon size={18} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="mt-9 px-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Lists
            </h2>
            <Plus size={16} className="text-zinc-500" />
          </div>

          <div className="space-y-1">
            {lists.map((item) => (
              <div
                key={item.name}
                className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm text-zinc-600"
              >
                <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                {item.name}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-auto border-t border-zinc-200 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-200 text-xs font-semibold text-zinc-700">
              Me
            </div>

            <div>
              <p className="text-sm font-semibold text-zinc-800">
                My workspace
              </p>
              <p className="text-xs text-zinc-500">
                Saved in this browser
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;

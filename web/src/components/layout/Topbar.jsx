
import { Menu, Search, Plus } from "lucide-react";

function Topbar({ onMenuClick, onAddTask }) {
  return (
    <header className="flex h-14 items-center justify-between border-b border-zinc-200 bg-white px-6">
      <div className="flex flex-1 items-center gap-4">
        <button
          onClick={onMenuClick}
          className="text-zinc-600 lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div className="flex w-full max-w-md items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2">
          <Search size={18} className="text-zinc-400" />
          <input
            type="text"
            placeholder="Search tasks"
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>
      </div>

      <button
        onClick={onAddTask}
        className="ml-4 flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700"
      >
        <Plus size={17} />
        Add task
      </button>
    </header>
  );
}

export default Topbar;

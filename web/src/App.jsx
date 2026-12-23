
import { useState } from "react";
import { Plus, Circle, CalendarDays, Flag } from "lucide-react";

import Sidebar from "./components/layout/Sidebar";
import Topbar from "./components/layout/Topbar";
import AddTaskForm from "./components/tasks/AddTaskForm";
import { todoService } from "./services/todoService";

function App() {
  const [todos, setTodos] = useState(() => todoService.getTodos());
  const [isFormOpen, setIsFormOpen] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleAddTask = async (data) => {
    const newTodo = await todoService.createTodo(data);
    setTodos((previous) => [newTodo, ...previous]);
  };

  return (
    <div className="flex min-h-screen bg-white text-zinc-900">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          onMenuClick={() => setIsSidebarOpen(true)}
          onAddTask={() => setIsFormOpen(true)}
        />

        <main className="flex-1 overflow-y-auto px-6 py-8">
          <div className="mx-auto max-w-3xl">
            <div className="mb-7">
              <p className="mb-2 text-sm text-zinc-500">
                Workspace / All tasks
              </p>

              <h1 className="text-3xl font-bold tracking-tight">
                All tasks
              </h1>

              <p className="mt-2 text-sm text-zinc-500">
                Manage and organize all your tasks in one place.
              </p>
            </div>

            {isFormOpen ? (
              <AddTaskForm
                onAdd={handleAddTask}
                onCancel={() => setIsFormOpen(false)}
              />
            ) : (
              <button
                onClick={() => setIsFormOpen(true)}
                className="mb-6 flex w-full items-center gap-3 rounded-xl border border-dashed border-zinc-300 p-4 text-sm text-zinc-500 hover:border-orange-700 hover:text-orange-700"
              >
                <Plus size={18} />
                Add task
              </button>
            )}

            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-semibold">
                Your tasks
              </h2>

              <span className="text-xs text-zinc-500">
                {todos.length} tasks
              </span>
            </div>

            <div className="divide-y divide-zinc-200 rounded-xl border border-zinc-200">
              {todos.length === 0 ? (
                <div className="p-10 text-center">
                  <Circle size={30} className="mx-auto mb-3 text-zinc-300" />
                  <p className="text-sm font-medium text-zinc-600">
                    No tasks yet
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    Add your first task to get started.
                  </p>
                </div>
              ) : (
                todos.map((todo) => (
                  <div
                    key={todo.id}
                    className="flex items-start gap-3 p-4"
                  >
                    <Circle size={19} className="mt-0.5 text-zinc-400" />

                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-medium">
                        {todo.title}
                      </h3>

                      {todo.notes && (
                        <p className="mt-1 text-xs text-zinc-500">
                          {todo.notes}
                        </p>
                      )}

                      <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-zinc-500">
                        {todo.dueDate && (
                          <span className="flex items-center gap-1">
                            <CalendarDays size={13} />
                            {todo.dueDate}
                          </span>
                        )}

                        <span className="flex items-center gap-1 capitalize">
                          <Flag size={13} />
                          {todo.priority}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;


const STORAGE_KEY = "taskflow-todos";

export const todoService = {
  getTodos() {
    const todos = localStorage.getItem(STORAGE_KEY);
    return todos ? JSON.parse(todos) : [];
  },

  createTodo(data) {
    const todos = this.getTodos();

    const newTodo = {
      id: crypto.randomUUID(),
      ...data,
      createdAt: new Date().toISOString(),
    };

    const updatedTodos = [newTodo, ...todos];

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedTodos)
    );

    return newTodo;
  },
};


import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { taskSchema, taskDefaults, PRIORITIES } from "../../schemas/task";

function AddTaskForm({ onAdd, onCancel }) {
  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(taskSchema),
    defaultValues: taskDefaults,
  });

  useEffect(() => {
    setFocus("title");
  }, [setFocus]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        reset(taskDefaults);
        onCancel();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [reset, onCancel]);

  const onValid = async (data) => {
    await onAdd(data);

    reset({
      ...taskDefaults,
      dueDate: data.dueDate ?? "",
      priority: data.priority,
    });

    setFocus("title");
  };

  return (
    <form
      onSubmit={handleSubmit(onValid)}
      noValidate
      className="mb-6 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm"
    >
      <div className="mb-5">
        <label className="mb-2 block text-sm font-semibold text-zinc-800">
          Task name
        </label>

        <input
          {...register("title")}
          placeholder="What needs to be done?"
          className="w-full rounded-lg border border-zinc-300 px-3 py-2.5 text-sm outline-none focus:border-orange-700"
        />

        {errors.title && (
          <p role="alert" className="mt-1 text-xs text-red-600">
            {errors.title.message}
          </p>
        )}
      </div>

      <div className="mb-5">
        <label className="mb-2 block text-sm font-semibold text-zinc-800">
          Notes
        </label>

        <input
          {...register("notes")}
          placeholder="Add some details (optional)"
          className="w-full rounded-lg border border-zinc-300 px-3 py-2.5 text-sm outline-none focus:border-orange-700"
        />

        {errors.notes && (
          <p role="alert" className="mt-1 text-xs text-red-600">
            {errors.notes.message}
          </p>
        )}
      </div>

      <div className="mb-5">
        <label className="mb-2 block text-sm font-semibold text-zinc-800">
          Due date
        </label>

        <input
          type="date"
          {...register("dueDate")}
          className="w-full rounded-lg border border-zinc-300 px-3 py-2.5 text-sm outline-none focus:border-orange-700"
        />

        {errors.dueDate && (
          <p role="alert" className="mt-1 text-xs text-red-600">
            {errors.dueDate.message}
          </p>
        )}
      </div>

      <div className="mb-6">
        <label className="mb-3 block text-sm font-semibold text-zinc-800">
          Priority
        </label>

        <div className="flex gap-3">
          {PRIORITIES.map((priority) => (
            <label key={priority}>
              <input
                type="radio"
                value={priority}
                {...register("priority")}
                className="peer sr-only"
              />

              <span className="block cursor-pointer rounded-lg border border-zinc-300 px-5 py-2 text-sm capitalize text-zinc-600 peer-checked:border-zinc-900 peer-checked:bg-zinc-900 peer-checked:text-white">
                {priority}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex justify-end gap-3 border-t border-zinc-200 pt-4">
        <button
          type="button"
          onClick={() => {
            reset(taskDefaults);
            onCancel();
          }}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-100"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-orange-700 px-5 py-2 text-sm font-medium text-white hover:bg-orange-800 disabled:opacity-50"
        >
          {isSubmitting ? "Adding…" : "Add task"}
        </button>
      </div>
    </form>
  );
}

export default AddTaskForm;

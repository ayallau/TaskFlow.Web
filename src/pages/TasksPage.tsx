import { useEffect, useReducer, useState } from "react";
import type { Task } from "../types/task";
import { Section } from "../components/shared/Section";
import { TaskForm } from "../components/task/TaskForm";
import { TaskList } from "../components/task/TaskList";
import { TaskSearch } from "../components/task/TaskSearch";
import { getTasks } from "../services/tasksService";
import { useSearchParams } from "react-router";
import { useToggle } from "../hooks/useToggle";
import { tasksReducer, initialTasksState } from "../reducers/tasksReducer";
import { EditTaskForm } from "../components/task/EditTaskForm";

export function TasksPage() {
  // ═══════════════════════════════════════════════════════════
  // Constants and Local State Management
  // ═══════════════════════════════════════════════════════════
  const [state, dispatch] = useReducer(tasksReducer, initialTasksState);

  const { tasks, loadStatus, loadError } = state;

  const [editingTaskId, setEditingTaskId] = useState<number | null>(null);

  const selectedTask = tasks.find((task) => task.id === editingTaskId) ?? null;

  const [searchParams, setSearchParams] = useSearchParams();
  const searchTerm = searchParams.get("search") ?? "";

  const statusParam = searchParams.get("status");
  const priorityParam = searchParams.get("priority");

  const status = statusParam === "open" || statusParam === "done" ? statusParam : "all";

  const priority =
    priorityParam === "low" || priorityParam === "medium" || priorityParam === "high" ? priorityParam : "all";

  // --- Visible tasks derived value ---
  const visibleTasks = tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = status === "all" || task.status === status;

    const matchesPriority = priority === "all" || task.priority === priority;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const visibleTasksCount = visibleTasks.length;
  // --- ---

  const [refreshKey, setRefreshKey] = useState(0);

  const { value: isTaskFormOpen, toggle: toggleTaskForm } = useToggle(false);

  // ═══════════════════════════════════════════════════════════
  // Event Handlers
  // ═══════════════════════════════════════════════════════════

  function handleRefresh() {
    setRefreshKey((prev) => prev + 1);
  }

  function handleSearchChange(value: string) {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);

        if (value.trim()) {
          next.set("search", value);
        } else {
          next.delete("search");
        }

        return next;
      },
      { replace: true },
    );
  }

  function handleStatusChange(value: string) {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);

        if (value === "all") {
          next.delete("status");
        } else {
          next.set("status", value);
        }

        return next;
      },
      { replace: true },
    );
  }

  function handlePriorityChange(value: string) {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);

        if (value === "all") {
          next.delete("priority");
        } else {
          next.set("priority", value);
        }

        return next;
      },
      { replace: true },
    );
  }

  function handleClearFilters() {
    setSearchParams({}, { replace: true });
  }

  function handleAddTask(task: Task) {
    dispatch({ type: "add", task });
  }

  function handleDeleteTask(taskId: number) {
    dispatch({ type: "delete", taskId });
  }

  function handleToggleStatus(taskId: number) {
    dispatch({ type: "toggleStatus", taskId });
  }

  function handleEditTask(taskId: number) {
    setEditingTaskId(taskId);
  }

  function handleSaveTask(updatedTask: Task) {
    dispatch({ type: "update", task: updatedTask });
    setEditingTaskId(null);
  }

  function handleCancelEdit() {
    setEditingTaskId(null);
  }

  // ═══════════════════════════════════════════════════════════
  // Effects
  // ═══════════════════════════════════════════════════════════

  useEffect(() => {
    const controller = new AbortController();

    async function loadTasks() {
      dispatch({ type: "loadStart" });

      try {
        const data = await getTasks(controller.signal);

        if (controller.signal.aborted) return;

        dispatch({ type: "loadSuccess", tasks: data });
      } catch (error) {
        if (controller.signal.aborted) return;

        dispatch({ type: "loadError", error: error instanceof Error ? error.message : "Failed to load tasks" });
      }
    }

    void loadTasks();

    return () => controller.abort();
  }, [refreshKey]);

  useEffect(() => {
    const label = visibleTasksCount === 1 ? "task" : "tasks";
    document.title = `TaskFlow (${visibleTasksCount} ${label})`;
  }, [visibleTasksCount]);

  // ═══════════════════════════════════════════════════════════
  // Render JSX
  // ═══════════════════════════════════════════════════════════

  return (
    <Section title="Tasks">
      <Section title="Add Task">
        <button type="button" onClick={toggleTaskForm} aria-expanded={isTaskFormOpen}>
          {isTaskFormOpen ? "Close Form" : "Add Task"}
        </button>

        {isTaskFormOpen && <TaskForm onAddTask={handleAddTask} />}
      </Section>

      <Section title="Search Task">
        <TaskSearch searchTerm={searchTerm} onSearchChange={handleSearchChange} />
      </Section>

      <Section title="Filter Tasks">
        <label htmlFor="task-status-filter">Status:</label>
        <select
          id="task-status-filter"
          value={status}
          onChange={(event) => handleStatusChange(event.currentTarget.value)}
        >
          <option value="all">All</option>
          <option value="open">Open</option>
          <option value="done">Done</option>
        </select>

        <label htmlFor="task-priority-filter">Priority:</label>
        <select
          id="task-priority-filter"
          value={priority}
          onChange={(event) => handlePriorityChange(event.currentTarget.value)}
        >
          <option value="all">All</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <button type="button" onClick={handleClearFilters}>
          Clear Filters
        </button>
      </Section>

      <Section title={`Task List (${visibleTasksCount})`}>
        <button type="button" onClick={handleRefresh} disabled={loadStatus === "loading"}>
          Refresh Tasks
        </button>

        {loadStatus === "loading" && <p role="status">Loading tasks...</p>}

        {loadStatus === "error" && <p role="alert">Failed to load tasks: {loadError}</p>}

        {loadStatus === "success" && tasks.length === 0 && <p>No tasks available.</p>}

        {loadStatus === "success" && tasks.length > 0 && visibleTasksCount === 0 && (
          <p>No tasks match the current filters.</p>
        )}

        {loadStatus === "success" && tasks.length > 0 && (
          <TaskList
            tasks={visibleTasks}
            onDelete={handleDeleteTask}
            onToggleStatus={handleToggleStatus}
            onEdit={handleEditTask}
          />
        )}
      </Section>
      {selectedTask && (
        <EditTaskForm key={selectedTask.id} task={selectedTask} onSave={handleSaveTask} onCancel={handleCancelEdit} />
      )}
    </Section>
  );
}

import type { Task } from "../types/task";

export type LoadStatus = "idle" | "loading" | "success" | "error";

export type TasksState = {
  tasks: Task[];
  loadStatus: LoadStatus;
  loadError: string | null;
};

export const initialTasksState: TasksState = {
  tasks: [],
  loadStatus: "idle",
  loadError: null,
};

export type TasksAction =
  | { type: "loadStart" }
  | { type: "loadSuccess"; tasks: Task[] }
  | { type: "loadError"; error: string }
  | { type: "add"; task: Task }
  | { type: "delete"; taskId: number }
  | { type: "toggleStatus"; taskId: number }
  | { type: "update"; task: Task };

export function tasksReducer(
  state: TasksState,
  action: TasksAction,
): TasksState {
  switch (action.type) {
    case "loadStart":
      return {
        ...state,
        loadStatus: "loading",
        loadError: null,
      };

    case "loadSuccess":
      return {
        tasks: action.tasks,
        loadStatus: "success",
        loadError: null,
      };

    case "loadError":
      return {
        ...state,
        loadStatus: "error",
        loadError: action.error,
      };

    case "add":
      return {
        ...state,
        tasks: [...state.tasks, action.task],
      };

    case "delete":
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.taskId),
      };

    case "toggleStatus":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.taskId
            ? { ...task, status: task.status === "open" ? "done" : "open" }
            : task,
        ),
      };

    case "update":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.task.id ? action.task : task,
        ),
      };
    default:
      return state;
  }
}

# D16EX4 — Tasks State Management: useState vs. useReducer

## Context

Originally, `TasksPage.tsx` managed `tasks`, `loadStatus`, and `loadError` using three separate `useState` hooks. Task updates were implemented directly in event handlers, and API loading required multiple setter calls.

In D16EX1, these related values and their update logic were consolidated into a local reducer in `src/reducers/tasksReducer.ts`.

## Before: useState

```tsx
const [tasks, setTasks] = useState<Task[]>([]);
const [loadStatus, setLoadStatus] = useState<LoadStatus>("idle");
const [loadError, setLoadError] = useState<string | null>(null);

function handleDeleteTask(taskId: number) {
  setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
}
```

## After: useReducer

```tsx
const [state, dispatch] = useReducer(tasksReducer, initialTasksState);
const { tasks, loadStatus, loadError } = state;

function handleDeleteTask(taskId: number) {
  dispatch({ type: "delete", taskId });
}
```

The reducer now defines six semantic actions: `loadStart`, `loadSuccess`, `loadError`, `add`, `delete`, and `toggleStatus`. Each action is typed using a discriminated union.

For example, a successful API response is represented by a single logical state transition:

```ts
case "loadSuccess":
  return {
    ...state,
    tasks: action.tasks,
    loadStatus: "success",
    loadError: null,
  };
```

## Trade-offs

| Aspect | useState (previous implementation) | useReducer (current implementation) |
| --- | --- | --- |
| Update logic | Distributed across handlers and effects | Centralized in a reducer |
| Related state updates | Multiple setter calls | One semantic action per transition |
| Testability | Update logic may need to be extracted | Pure reducer can be tested independently of the UI |
| Maintainability | More difficult as update rules grow | More structured when adding actions |
| Code size and complexity | Less boilerplate | Additional action types and reducer code |
| Rendering performance | No inherent advantage | No inherent advantage |

## State Ownership and Separation of Concerns

- `TasksPage` owns the local reducer state, handles user interactions, and coordinates asynchronous loading through its effect.
- `tasksReducer` calculates the next state synchronously, without side effects or mutation.
- `tasksService` handles API data access.
- Local task actions (`add`, `delete`, `toggleStatus`) update the task collection without changing the API loading status or error.

The API request remains outside the reducer:

```tsx
dispatch({ type: "loadStart" });
// Inside the existing try block:
const data = await getTasks(controller.signal);
if (controller.signal.aborted) return;
dispatch({ type: "loadSuccess", tasks: data });
```

The existing error handling dispatches `loadError` for non-aborted failures. Keeping asynchronous work outside the reducer preserves its purity and makes state transitions predictable.

## Why Other State Remains Outside the Reducer

| Value | Current mechanism | Reason |
| --- | --- | --- |
| `refreshKey` | `useState` | Simple, independent update that triggers the loading effect |
| `isTaskFormOpen` | `useToggle` | Simple local UI state |
| Search, status and priority filters | `useSearchParams` | The URL is their source of truth |
| `visibleTasks`, `visibleTasksCount` | Derived values | Calculated from existing data; no additional state needed |

Values should not be grouped into a reducer merely because they belong to the same component. They should be grouped when their update logic or state transitions justify it.

## Decision

**Use `useReducer` for the current task collection and related loading state, while keeping simple and independent state in its existing mechanisms.**

The migration is justified because it reduces the complexity of `TasksPage` by centralizing update rules, improves maintainability when adding actions, and allows the update logic to be tested independently of the UI. The trade-off is a larger amount of code and additional abstractions.

The reducer organizes complexity rather than eliminating it. Its benefits are architectural, not an automatic improvement in rendering performance.

## Future Consideration

The current API is a static mock JSON source. Task additions, deletions, and status changes are local and are not persisted to a backend. Refreshing the task collection can replace these local changes with the mock API response.

When TanStack Query is introduced in Day 18, reassess the reducer's responsibility for server-derived data and loading states. Keep client-side UI state separate from server-state synchronization.

## Verification

The implementation was reviewed against the submitted D16EX1 diff. No independent runtime, build, or lint verification is claimed in this document.

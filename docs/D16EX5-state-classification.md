# D16EX5 — State Classification

**Project:** TaskFlow.Web  
**Day 16:** useReducer + State Management

## Objective

Classify application values according to their source of truth, ownership, scope, and relationship to other values. Choose a state management mechanism only after understanding the nature of the data.

## Classification categories

| Category | Meaning |
| --- | --- |
| Local Client State | Client-owned state used within a component or a limited subtree. |
| Global Client State | Client-owned state shared across different parts of the application. |
| Server State | Data whose authoritative source is the server; the client holds a local representation. |
| Derived Value | A value calculated from existing data rather than stored independently. |
| URL State | State whose source of truth is the URL. |
| Server State Metadata | Client-managed information about the loading, errors, or synchronization of server data. This is a descriptive architectural category, not an official React state type. |

These categories describe different dimensions and are not inherently mutually exclusive. For example, a derived value may be globally accessible, and server-state metadata may be locally owned.

## TaskFlow classification

The following table reflects the Day 16 implementation reviewed in the course, including the migration of task state to `useReducer`.

| # | Value | Owner / location | Classification | Rationale |
| --- | --- | --- | --- | --- |
| 1 | `tasks` | `TasksPage` / `tasksReducer` | Mock Server State + local changes | Initially loaded from a static mock API; additions, deletions and status changes are client-only and are not persisted to the API. |
| 2 | `loadStatus` | `tasksReducer` | Server State Metadata | Describes the lifecycle of task loading: idle, loading, success or error. |
| 3 | `loadError` | `tasksReducer` | Server State Metadata | Stores the error message associated with a failed task request. |
| 4 | `refreshKey` | `TasksPage` | Local Client State | A local trigger for rerunning the task-loading effect. |
| 5 | `isTaskFormOpen` | `TasksPage` | Local Client State | Controls the visibility of the task creation form. |
| 6 | `searchTerm` | `TasksPage` | URL State | Read from the URL query parameters; no independent React state is needed. |
| 7 | `visibleTasks` | `TasksPage` | Derived Value | Calculated from the task list and active search/filter values. |
| 8 | `visibleTasksCount` | `TasksPage` | Derived Value | Calculated from `visibleTasks.length`. |
| 9 | `user` | `AuthProvider` | Global Client State | Holds the mock authenticated user in memory and shares it through AuthContext. |
| 10 | `isAuthenticated` | `AuthProvider` | Derived Value (globally accessible) | Calculated as `user !== null`; not independently stored. |
| 11 | `theme` | `ThemeProvider` | Global Client State | A shared appearance preference persisted locally. |
| 12 | `isSidebarOpen` | `AppLayout` | Local Client State | A layout-owned preference persisted in localStorage; persistence does not make it global. |
| 13 | `email` | `LoginForm` | Local Client State | A user-entered form value before authentication. |
| 14 | `password` | `LoginForm` | Local Client State | A temporary credential input; sending it to a server does not change its classification. |
| 15 | `form` | `TaskForm` | Local Client State | Holds the editable values of the task creation form. |
| 16 | `touched` | `TaskForm` | Local Client State | Tracks field interactions for validation feedback. |
| 17 | `submitAttempted` | `TaskForm` | Local Client State | Tracks whether the user attempted to submit the form. |
| 18 | `users` | `UsersPage` | Local Client State (mock domain data) | A local React snapshot of in-memory mock users, refreshed explicitly after updates. |

## Current mock implementation versus a real backend

| Value | Current implementation | With a real backend |
| --- | --- | --- |
| `tasks` | Mock API snapshot with unpersisted local changes | Server State when the backend is authoritative and changes are synchronized with it. |
| `users` | Local snapshot of in-memory mock data | Server State when loaded from and managed by the backend. |
| `user` | Global Client State from mock authentication | Server-authoritative user/session information represented on the client and potentially shared globally. |

### Authentication example

The email and password entered into a login form remain Local Client State even when sent to a real backend. An authenticated user returned by the backend represents Server State when the backend is authoritative for that identity and session information. An access token or session cookie is a credential mechanism, not the reason for the classification. Authentication credentials should not be logged or persisted unnecessarily.

## Architectural principles

- **Source of Truth:** determine whether the client, URL, or server owns the authoritative information.
- **State Scope and Ownership:** keep client state close to its consumers; share it broadly only when justified.
- **Persistence:** storing a value in localStorage does not make it global.
- **Derived Values:** calculate values from existing information rather than creating redundant independent state.
- **Separation of Concerns:** distinguish business data, request metadata, and UI state.
- **State Update Mechanism:** useState and useReducer determine how state is updated, not whether it is local, global, or server-owned.

## Decision

Retain the current TaskFlow architecture for this learning stage: local UI and form state, shared authentication and theme context, URL-backed filters, derived list values, and the task reducer for coordinated task data and loading transitions. Reassess server-data ownership and synchronization when introducing TanStack Query on Day 18.

This exercise is documentation only. The classifications are based on the reviewed implementation and submitted diffs; no independent runtime, build, or lint verification is claimed.

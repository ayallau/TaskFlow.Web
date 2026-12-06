import { Route, Routes } from "react-router";
import { DashboardPage } from "../pages/DashboardPage";
import { TasksPage } from "../pages/TasksPage";
import { UsersPage } from "../pages/UsersPage";
import { AboutPage } from "../pages/AboutPage";
import { LoginPage } from "../pages/LoginPage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { AppLayout } from "../components/layout/AppLayout";
import { routePaths } from "./routePaths";
import { TaskDetailsPage } from "../pages/TaskDetailsPage";
import { UserDetailsPage } from "../pages/UserDetailsPage";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { ProtectedRoute } from "./ProtectedRoute";

export function AppRoutes() {
  const auth = useContext(AuthContext);

  if (auth === null) {
    throw new Error("AppRoutes requires AuthProvider");
  }

  const { user, login, logout } = auth;

  return (
    <Routes>
      <Route element={<ProtectedRoute user={user} />}>
        <Route element={<AppLayout onLogout={logout} />}>
          <Route path={routePaths.dashboard} element={<DashboardPage />} />
          <Route path={routePaths.tasks} element={<TasksPage />} />
          <Route path={routePaths.taskDetails} element={<TaskDetailsPage />} />
          <Route path={routePaths.users} element={<UsersPage role={user?.role} />} />
          <Route path={routePaths.userDetails} element={<UserDetailsPage />} />
        </Route>
      </Route>
      <Route path={routePaths.about} element={<AboutPage />} />
      <Route path={routePaths.login} element={<LoginPage user={user} onLogin={login} />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

import { Link, useLocation, useNavigate } from "react-router";
import { LoginForm } from "../components/auth/LoginForm";
import { Section } from "../components/shared/Section";
import { routePaths } from "../routes/routePaths";
import type { LoginFormValues } from "../types/loginFormValues";
import { useAuth } from "../hooks/useAuth";

export function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from;

  function handleLogin(values: LoginFormValues): boolean {
    const success = login(values);

    if (success) {
      const destination =
        from &&
        typeof from.pathname === "string" &&
        from.pathname.startsWith("/") &&
        !from.pathname.startsWith("//") &&
        from.pathname !== routePaths.login
          ? `${from.pathname}${from.search ?? ""}${from.hash ?? ""}`
          : routePaths.dashboard;

      navigate(destination, { replace: true });
    }

    return success;
  }

  return (
    <Section title="Login">
      {user ? (
        <>
          <p>
            Logged in as {user.name} ({user.role})
          </p>
          <Link to={routePaths.dashboard}>Go to Dashboard</Link>
        </>
      ) : (
        <LoginForm onLogin={handleLogin} />
      )}
    </Section>
  );
}

import { useState, type ReactNode } from "react";
import { AuthContext } from "./AuthContext";
import type { AuthUser } from "../types/auth";
import type { LoginFormValues } from "../types/loginFormValues";
import { authenticate } from "../services/authService";

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(null);

  const isAuthenticated = user !== null;

  function login(values: LoginFormValues): boolean {
    const authenticatedUser = authenticate(values);

    if (!authenticatedUser) {
      return false;
    }

    setUser(authenticatedUser);
    return true;
  }

  function logout(): void {
    setUser(null);
  }

  return <AuthContext value={{ user, isAuthenticated, login, logout }}>{children}</AuthContext>;
}

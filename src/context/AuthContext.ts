import { createContext } from "react";
import type { AuthUser } from "../types/auth";
import type { LoginFormValues } from "../types/loginFormValues";

export type AuthContextValue = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (values: LoginFormValues) => boolean;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

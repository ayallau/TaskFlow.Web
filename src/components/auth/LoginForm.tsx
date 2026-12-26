import { useForm } from "react-hook-form";
import type { LoginFormValues } from "../../types/loginFormValues";

type LoginFormProps = {
  onLogin: (values: LoginFormValues) => boolean;
};

export function LoginForm({ onLogin }: LoginFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginFormValues>({
    defaultValues: {
      email: "",
      password: "",
    },
  });
  function onSubmit(data: LoginFormValues) {
    const success = onLogin(data);

    if (!success) {
      setError("root.server", {
        type: "server",
        message: "Invalid email or password",
      });
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div>
        <label htmlFor="email">Email</label>

        <input
          type="email"
          id="email"
          autoComplete="username"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email address" },
          })}
        />

        {errors.email && (
          <p id="email-error" role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="password">Password</label>

        <input
          type="password"
          id="password"
          autoComplete="current-password"
          aria-invalid={!!errors.password}
          aria-describedby={errors.password ? "password-error" : undefined}
          {...register("password", {
            required: "Password is required",
          })}
        />
        {errors.password && (
          <p id="password-error" role="alert">
            {errors.password.message}
          </p>
        )}
      </div>

      {errors.root?.server && <p role="alert">{errors.root.server.message}</p>}

      <button type="submit">Login</button>
    </form>
  );
}

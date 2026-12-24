import axios from "axios";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthProviderContext";
import AuthLayout from "./AuthLayout";
import Field from "./Field";

const Login = () => {
  const [, setAuthUser] = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const submit = async ({ email, password }) => {
    try {
      const response = await axios.post("/api/user/login", { email, password });
      localStorage.setItem("ChatApp", JSON.stringify(response.data));
      toast.dismiss(); // clear errors from earlier attempts
      toast.success("Logged in");
      setAuthUser(response.data);
    } catch (error) {
      toast.error(
        error.response?.data?.error || "Couldn't reach the server. Please try again."
      );
    }
  };

  return (
    <AuthLayout title="Log in" subtitle="Pick up your conversations where you left them.">
      <form onSubmit={handleSubmit(submit)} noValidate className="space-y-5">
        <Field
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email}
          {...register("email", {
            required: "Enter your email",
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
              message: "Enter a valid email address",
            },
          })}
        />
        <Field
          label="Password"
          type="password"
          autoComplete="current-password"
          error={errors.password}
          {...register("password", {
            required: "Enter your password",
            minLength: { value: 6, message: "Password must be at least 6 characters" },
            maxLength: { value: 10, message: "Password can be at most 10 characters" },
          })}
        />
        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full text-base">
          {isSubmitting ? "Logging in..." : "Log in"}
        </button>
      </form>
      <p className="mt-6 text-base-content/75">
        New here?{" "}
        <Link to="/signup" className="font-medium text-accent underline underline-offset-4">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Login;

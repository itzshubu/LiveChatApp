import axios from "axios";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthProviderContext";
import AuthLayout from "./AuthLayout";
import Field from "./Field";

const Signup = () => {
  const [, setAuthUser] = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const submit = async (data) => {
    try {
      const response = await axios.post("/api/user/signup", {
        fullname: data.username,
        email: data.email,
        password: data.password,
        confirmpass: data.confirmpassword,
      });
      localStorage.setItem("ChatApp", JSON.stringify(response.data));
      toast.dismiss(); // clear errors from earlier attempts
      toast.success("Account created");
      setAuthUser(response.data);
    } catch (error) {
      toast.error(
        error.response?.data?.error || "Couldn't reach the server. Please try again."
      );
    }
  };

  return (
    <AuthLayout title="Create your account" subtitle="It takes a name, an email and a password.">
      <form onSubmit={handleSubmit(submit)} noValidate className="space-y-5">
        <Field
          label="Name"
          autoComplete="name"
          error={errors.username}
          {...register("username", {
            validate: (value) => value.trim() !== "" || "Enter your name",
          })}
        />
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
          label="Password (6 to 10 characters)"
          type="password"
          autoComplete="new-password"
          error={errors.password}
          {...register("password", {
            required: "Choose a password",
            minLength: { value: 6, message: "Password must be at least 6 characters" },
            maxLength: { value: 10, message: "Password can be at most 10 characters" },
          })}
        />
        <Field
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          error={errors.confirmpassword}
          {...register("confirmpassword", {
            required: "Enter the password again",
            validate: (value, form) => value === form.password || "Passwords do not match",
          })}
        />
        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full text-base">
          {isSubmitting ? "Creating account..." : "Create account"}
        </button>
      </form>
      <p className="mt-6 text-base-content/75">
        Already have an account?{" "}
        <Link to="/login" className="font-medium text-accent underline underline-offset-4">
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Signup;

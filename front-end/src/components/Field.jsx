import { forwardRef, useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

// Labelled input with its error message. Password fields get a show/hide button.
const Field = forwardRef(function Field({ label, error, type = "text", ...input }, ref) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";
  const id = `field-${input.name}`;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <div className="relative">
        <input
          {...input}
          ref={ref}
          id={id}
          type={isPassword && visible ? "text" : type}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`text-field ${isPassword ? "pr-12" : ""}`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            aria-label={visible ? "Hide password" : "Show password"}
            className="icon-button absolute right-0.5 top-0.5"
          >
            {visible ? <FiEyeOff /> : <FiEye />}
          </button>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-error">
          {error.message}
        </p>
      )}
    </div>
  );
});

export default Field;

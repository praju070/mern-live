import { useState } from "react";

function PasswordField({
  label,
  name,
  value,
  onChange,
  required = false,
  minLength,
  disabled = false,
  autoComplete = "current-password",
}) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <label className="password-field">
      {label}
      <span className="password-input-wrap">
        <input
          type={isVisible ? "text" : "password"}
          name={name}
          required={required}
          minLength={minLength}
          value={value}
          onChange={onChange}
          disabled={disabled}
          autoComplete={autoComplete}
        />
        <button
          type="button"
          className="password-visibility-toggle"
          aria-label={`${isVisible ? "Hide" : "Show"} ${label.toLowerCase()}`}
          aria-pressed={isVisible}
          disabled={disabled}
          onClick={() => setIsVisible((visible) => !visible)}
        >
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {isVisible ? (
              <>
                <path d="m3 3 18 18" />
                <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                <path d="M9.9 5.1A11 11 0 0 1 12 4.9c5.3 0 9 7.1 9 7.1a15.7 15.7 0 0 1-3.1 3.8" />
                <path d="M6.6 6.6C3.8 8.3 2 12 2 12s3.8 7.1 10 7.1a10 10 0 0 0 4.1-.9" />
              </>
            ) : (
              <>
                <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
                <circle cx="12" cy="12" r="3" />
              </>
            )}
          </svg>
        </button>
      </span>
    </label>
  );
}

export default PasswordField;

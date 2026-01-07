"use client";

function InputField({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  className = "",
  error,
}) {
  return (
    <div className={`mb-5 ${className}`}>
      {label && (
        <label htmlFor={label} className="label-text">
          {label}
        </label>
      )}
      <input
        id={label}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`input-field ${
          error ? "border-rose-500 focus:ring-rose-500/50" : ""
        }`}
      />
      {error && <p className="error-message">{error}</p>}
    </div>
  );
}

export default InputField;

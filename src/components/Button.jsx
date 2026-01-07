function Button({
  type = "button",
  onClick,
  children,
  className = "",
  disabled = false,
  variant = "primary",
}) {
  const baseClass = "btn";
  const variants = {
    primary: "",
    secondary: "btn-secondary",
    outline: "btn-outline",
    danger: "bg-rose-600 hover:bg-rose-700 shadow-rose-500/25",
  };

  const finalClassName = `${baseClass} ${variants[variant] || ""} ${className}`;

  return (
    <button
      type={type}
      onClick={onClick}
      className={finalClassName}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;

function Button({
  children,
  href,
  type = "button",
  variant = "primary",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold transition duration-300";

  const styles = {
    primary:
      "bg-red-600 text-white hover:bg-red-700",

    secondary:
      "border border-red-600 text-red-600 hover:bg-red-600 hover:text-white",
  };

  if (href) {
    return (
      <a
        href={href}
        className={`${base} ${styles[variant]} ${className}`}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={`${base} ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
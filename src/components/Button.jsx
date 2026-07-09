export const Button = ({ children, size, className = "", onClick }) => {
  const baseClasses =
    "relative overflow-hidden rounded-full font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-primary bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25";

  const sizeClasses = {
    small: "px-4 py-1 text-sm",
    medium: "px-4 py-3 text-base",
    large: "px-5 py-4 text-lg",
    full: "w-full px-4 py-3 text-base",
  };

  const classes = `${baseClasses} ${sizeClasses[size] || sizeClasses.medium} ${className || ""}`;
  return (
    <button className={classes} onClick={onClick}>
      <span className="relative flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
};

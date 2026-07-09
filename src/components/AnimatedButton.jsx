export const AnimatedButton = ({ children, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="relative flex items-center bg-transparent border border-border text-foreground hover:border-primary/50 transition-all duration-1000 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed group px-8 py-4 text-lg font-medium rounded-full overflow-visible"
    >
      <span
        aria-hidden="true"
        className="absolute -inset-0.5 rounded-[inherit] pointer-events-none"
        style={{
          padding: "2px",
          background:
            "conic-gradient(from var(--angle, 0deg), transparent 0%, var(--color-primary) 15%, transparent 35%)",
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          animation: "rotate-angle 2.5s linear infinite",
        }}
      />
      {children}
    </button>
  );
};

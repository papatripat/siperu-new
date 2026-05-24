export default function Card({
  children,
  className = "",
  hover = false,
  glass = false,
  padding = "p-5",
  ...props
}) {
  return (
    <div
      className={`
        rounded-xl border
        ${glass
          ? "glass"
          : "bg-white border-gray-100"
        }
        ${hover ? "card-hover" : ""}
        shadow-sm
        ${padding}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = "" }) {
  return (
    <div className={`flex items-center justify-between mb-4 ${className}`}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className = "" }) {
  return (
    <h3 className={`text-base font-semibold text-navy-950 ${className}`}>
      {children}
    </h3>
  );
}

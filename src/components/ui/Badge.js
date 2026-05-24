import { STATUS_CONFIG } from "@/lib/constants";

export default function Badge({ status, children, className = "" }) {
  if (status && STATUS_CONFIG[status]) {
    const config = STATUS_CONFIG[status];
    return (
      <span
        className={`
          inline-flex items-center gap-1.5 px-2.5 py-1
          text-xs font-semibold rounded-full
          ${config.bgClass}
          ${className}
        `}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${config.dotClass}`} />
        {children || config.label}
      </span>
    );
  }

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 px-2.5 py-1
        text-xs font-semibold rounded-full
        bg-gray-100 text-gray-700
        ${className}
      `}
    >
      {children}
    </span>
  );
}

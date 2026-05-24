"use client";

import { Loader2 } from "lucide-react";

const variants = {
  primary:
    "bg-navy-900 text-white hover:bg-navy-800 active:bg-navy-700 shadow-sm",
  accent:
    "bg-yellow-500 text-navy-950 hover:bg-yellow-400 active:bg-yellow-600 shadow-sm font-semibold",
  outline:
    "border-2 border-navy-200 text-navy-900 hover:bg-navy-50 active:bg-navy-100",
  ghost: "text-navy-700 hover:bg-navy-50 active:bg-navy-100",
  danger: "bg-danger-500 text-white hover:bg-danger-600 active:bg-danger-600",
  success:
    "bg-success-500 text-white hover:bg-success-600 active:bg-success-600",
};

const sizes = {
  sm: "px-3 py-1.5 text-sm rounded-lg gap-1.5",
  md: "px-5 py-2.5 text-sm rounded-lg gap-2",
  lg: "px-6 py-3 text-base rounded-xl gap-2.5",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  icon: Icon,
  iconRight: IconRight,
  className = "",
  ...props
}) {
  return (
    <button
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center font-medium
        transition-all duration-200 ease-out
        disabled:opacity-50 disabled:cursor-not-allowed
        cursor-pointer
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : Icon ? (
        <Icon className="w-4 h-4 shrink-0" />
      ) : null}
      {children}
      {IconRight && !loading && (
        <IconRight className="w-4 h-4 shrink-0" />
      )}
    </button>
  );
}

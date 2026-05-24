"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function Input({
  label,
  type = "text",
  error,
  icon: Icon,
  className = "",
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-gray-700">{label}</label>
      )}
      <div className="relative">
        {Icon && (
          <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400 pointer-events-none" />
        )}
        <input
          type={inputType}
          className={`
            w-full rounded-lg border bg-white
            text-sm text-navy-950 placeholder:text-gray-400
            transition-all duration-200
            ${Icon ? "pl-10" : "pl-4"} 
            ${isPassword ? "pr-10" : "pr-4"}
            py-2.5
            ${
              error
                ? "border-danger-400 focus:ring-danger-100"
                : "border-gray-200 hover:border-gray-300 focus:border-navy-400"
            }
          `}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            {showPassword ? (
              <EyeOff className="w-4.5 h-4.5" />
            ) : (
              <Eye className="w-4.5 h-4.5" />
            )}
          </button>
        )}
      </div>
      {error && <p className="text-xs text-danger-500 mt-0.5">{error}</p>}
    </div>
  );
}

export function Textarea({
  label,
  error,
  className = "",
  rows = 4,
  ...props
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-gray-700">{label}</label>
      )}
      <textarea
        rows={rows}
        className={`
          w-full rounded-lg border bg-white
          text-sm text-navy-950 placeholder:text-gray-400
          transition-all duration-200 px-4 py-2.5 resize-none
          ${
            error
              ? "border-danger-400 focus:ring-danger-100"
              : "border-gray-200 hover:border-gray-300 focus:border-navy-400"
          }
        `}
        {...props}
      />
      {error && <p className="text-xs text-danger-500 mt-0.5">{error}</p>}
    </div>
  );
}

export function Select({
  label,
  error,
  options = [],
  placeholder,
  className = "",
  ...props
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-gray-700">{label}</label>
      )}
      <select
        className={`
          w-full rounded-lg border bg-white
          text-sm text-navy-950
          transition-all duration-200 px-4 py-2.5
          appearance-none cursor-pointer
          ${
            error
              ? "border-danger-400"
              : "border-gray-200 hover:border-gray-300 focus:border-navy-400"
          }
        `}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-danger-500 mt-0.5">{error}</p>}
    </div>
  );
}

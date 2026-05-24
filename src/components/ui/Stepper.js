"use client";

import { Check } from "lucide-react";

export default function Stepper({ steps, currentStep }) {
  return (
    <div className="flex items-center w-full px-2">
      {steps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isActive = index === currentStep;
        const isLast = index === steps.length - 1;

        return (
          <div key={index} className="flex items-center flex-1 last:flex-none">
            {/* Step circle */}
            <div className="flex flex-col items-center gap-2 min-w-0">
              <div
                className={`
                  w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold
                  transition-all duration-300 shrink-0
                  ${
                    isCompleted
                      ? "bg-navy-900 text-white"
                      : isActive
                      ? "bg-yellow-500 text-navy-950 ring-4 ring-yellow-200"
                      : "bg-gray-100 text-gray-400 border-2 border-gray-200"
                  }
                `}
              >
                {isCompleted ? (
                  <Check className="w-4.5 h-4.5" strokeWidth={3} />
                ) : (
                  index + 1
                )}
              </div>
              <span
                className={`text-xs font-medium text-center leading-tight max-w-[80px] truncate
                  ${isActive ? "text-navy-900" : isCompleted ? "text-navy-700" : "text-gray-400"}
                `}
              >
                {step}
              </span>
            </div>

            {/* Connector line */}
            {!isLast && (
              <div className="flex-1 mx-2 mt-[-24px]">
                <div className="h-0.5 w-full bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ease-out
                      ${isCompleted ? "w-full bg-navy-900" : "w-0 bg-navy-400"}
                    `}
                  />
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

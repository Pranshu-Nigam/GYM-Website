import { ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"

interface InteractiveHoverButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "light" | "dark"
}

export function InteractiveHoverButton({
  children,
  className,
  variant = "light",
  ...props
}: InteractiveHoverButtonProps) {
  const isDark = variant === "dark";

  return (
    <button
      className={cn(
        "group/btn relative w-auto cursor-pointer overflow-hidden rounded-full border p-2 px-6 text-center font-semibold",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-center gap-2">
        <div className={cn(
          "h-2 w-2 rounded-full transition-all duration-300 group-hover/btn:scale-[100.8]",
          isDark ? "bg-white" : "bg-[#0A0A0A]"
        )}></div>
        <span className="inline-block transition-all duration-300 group-hover/btn:translate-x-12 group-hover/btn:opacity-0">
          {children}
        </span>
      </div>
      <div className={cn(
        "absolute top-0 z-10 flex h-full w-full translate-x-12 items-center justify-center gap-2 opacity-0 transition-all duration-300 group-hover/btn:-translate-x-5 group-hover/btn:opacity-100",
        isDark ? "text-[#0A0A0A]" : "text-white"
      )}>
        <span>{children}</span>
        <ArrowRight className="size-4" />
      </div>
    </button>
  )
}

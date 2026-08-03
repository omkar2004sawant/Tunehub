import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/40 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-violet-600 text-white shadow-[0_10px_24px_-14px_rgba(0,0,0,0.78)] hover:-translate-y-px hover:bg-violet-500",
        destructive:
          "bg-destructive text-destructive-foreground shadow-[0_10px_24px_-14px_rgba(0,0,0,0.78)] hover:bg-destructive/90",
        outline:
          "border border-white/10 bg-[#27272A]/90 text-violet-100 shadow-[0_10px_24px_-14px_rgba(0,0,0,0.78)] hover:-translate-y-px hover:bg-[#303037] hover:text-violet-50",
        secondary:
          "bg-[#27272A]/90 text-zinc-100 shadow-[0_10px_24px_-14px_rgba(0,0,0,0.78)] hover:-translate-y-px hover:bg-[#303037]",
        ghost: "text-zinc-200 hover:bg-[#27272A]/90 hover:text-white",
        link: "text-violet-300 underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-lg px-3 text-xs",
        lg: "h-10 rounded-xl px-8",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }

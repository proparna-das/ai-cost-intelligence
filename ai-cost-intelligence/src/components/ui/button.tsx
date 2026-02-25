import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:pointer-events-none disabled:opacity-50 select-none outline-none group/btn relative overflow-hidden",
  {
    variants: {
      variant: {
        default:
          "bg-black text-white hover:bg-[#111] dark:bg-white dark:text-black dark:hover:bg-neutral-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
        outline:
          "border border-black/[0.1] bg-white text-black hover:bg-black/[0.02] dark:border-white/[0.1] dark:bg-transparent dark:text-white dark:hover:bg-white/[0.05] shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
        secondary:
          "bg-neutral-100 text-black hover:bg-neutral-200 dark:bg-neutral-800 dark:text-white dark:hover:bg-neutral-700 active:scale-[0.98]",
        ghost:
          "text-black hover:bg-black/[0.05] dark:text-white dark:hover:bg-white/[0.05] active:scale-[0.95]",
        destructive:
          "bg-red-600 text-white hover:bg-red-700 shadow-sm active:scale-[0.98]",
        link: "text-black dark:text-white underline-offset-4 hover:underline",
        primary:
          "bg-black text-white dark:bg-white dark:text-black font-semibold hover:scale-[1.03] active:scale-[0.98] shadow-lg shadow-black/10 dark:shadow-white/10 after:content-[''] after:absolute after:top-0 after:-left-[100%] after:w-full after:h-full after:bg-gradient-to-r after:from-transparent after:via-white/20 dark:after:via-black/10 after:to-transparent after:transition-all after:duration-700 hover:after:left-[100%]",
      },
      size: {
        default: "h-11 px-8",
        xs: "h-8 px-3 text-xs",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-10 text-base",
        icon: "h-10 w-10",
        "icon-sm": "h-8 w-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };

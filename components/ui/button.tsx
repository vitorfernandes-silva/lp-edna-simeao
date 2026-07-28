import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.98]",
  {
    variants: {
      variant: {
        default:
          "bg-[#B80065] text-white hover:bg-[#990054] shadow-md hover:shadow-lg focus-visible:ring-[#B80065]",
        secondary:
          "bg-[#F9E8F2] text-[#B80065] hover:bg-[#F2D9E6] font-semibold focus-visible:ring-[#B80065]",
        outline:
          "border-2 border-[#B80065] text-[#B80065] bg-transparent hover:bg-[#F9E8F2] focus-visible:ring-[#B80065]",
        whatsapp:
          "bg-[#25D366] text-white hover:bg-[#20ba59] shadow-md hover:shadow-lg focus-visible:ring-[#25D366]",
        ghost:
          "text-[#1A1A1A] hover:bg-neutral-100 hover:text-[#B80065]",
        link:
          "text-[#B80065] underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        default: "h-11 px-6 py-2.5 text-base font-semibold",
        sm: "h-9 px-4 text-xs font-semibold",
        lg: "h-13 px-8 py-3 text-lg font-bold",
        icon: "h-11 w-11 p-0 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };

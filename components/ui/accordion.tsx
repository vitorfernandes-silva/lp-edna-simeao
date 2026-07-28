"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface AccordionItemContextValue {
  value: string;
  isOpen: boolean;
  toggle: () => void;
}

const AccordionItemContext = React.createContext<AccordionItemContextValue | null>(null);

export function Accordion({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("divide-y divide-neutral-200 border-t border-b border-neutral-200", className)}>{children}</div>;
}

export function AccordionItem({
  value,
  children,
  className,
}: {
  value: string;
  children: React.ReactNode;
  className?: string;
}) {
  const [isOpen, setIsOpen] = React.useState(false);
  const toggle = () => setIsOpen((prev) => !prev);

  return (
    <AccordionItemContext.Provider value={{ value, isOpen, toggle }}>
      <div className={cn("py-2", className)}>{children}</div>
    </AccordionItemContext.Provider>
  );
}

export function AccordionTrigger({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ctx = React.useContext(AccordionItemContext);
  if (!ctx) return null;

  return (
    <button
      type="button"
      onClick={ctx.toggle}
      aria-expanded={ctx.isOpen}
      className={cn(
        "flex w-full items-center justify-between py-4 text-left font-poppins text-lg font-semibold text-[#1A1A1A] transition-all hover:text-[#B80065] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B80065] rounded-lg px-2",
        className
      )}
    >
      {children}
      <ChevronDown
        className={cn(
          "h-5 w-5 shrink-0 text-[#D6338C] transition-transform duration-200",
          ctx.isOpen && "rotate-180"
        )}
      />
    </button>
  );
}

export function AccordionContent({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ctx = React.useContext(AccordionItemContext);
  if (!ctx || !ctx.isOpen) return null;

  return (
    <div
      className={cn(
        "px-2 pb-4 pt-1 text-base text-[#4A4A4A] leading-relaxed animate-in fade-in-50 duration-200",
        className
      )}
    >
      {children}
    </div>
  );
}

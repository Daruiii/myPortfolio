import { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export const Section = ({ className, children, ...props }: ComponentPropsWithoutRef<"section">) => (
  <section className={cn("spine", className)} {...props}>
    {children}
  </section>
);

export function ChapterBreak() {
  return (
    <div className="rule-row" aria-hidden="true">
      <div className="spine">
        <div className="hatch-sep" />
      </div>
    </div>
  );
}

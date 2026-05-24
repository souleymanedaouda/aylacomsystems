import { ReactNode } from "react";

export function SectionHeader({ eyebrow, title, description, align = "center" }: {
  eyebrow?: string; title: ReactNode; description?: ReactNode; align?: "center" | "left";
}) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""} animate-fade-up`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-green" /> {eyebrow}
        </span>
      )}
      <h2 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight">{title}</h2>
      {description && <p className="mt-4 text-base md:text-lg text-muted-foreground">{description}</p>}
    </div>
  );
}

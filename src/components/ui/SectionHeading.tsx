import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeading({ title, subtitle, align = "center" }: SectionHeadingProps) {
  return (
    <div className={cn("mb-8 sm:mb-12", align === "center" && "text-center")}>
      <h2 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-text-dark-secondary">{subtitle}</p>}
    </div>
  );
}

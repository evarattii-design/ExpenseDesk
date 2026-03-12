import { cn } from "@/components/utils/cn";

export function TitleText({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "bg-gradient-to-r from-indigo-200 via-sky-200 to-violet-200 bg-clip-text text-transparent",
        className
      )}
    >
      {children}
    </span>
  );
}


import { cn } from "@/lib/utils";
import type { AccessLevel } from "@/lib/roles";

const STYLE: Record<AccessLevel, string> = {
  public: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
  internal: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  confidential: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
};

export function LevelBadge({ level, className }: { level: AccessLevel; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium", STYLE[level], className)}>
      {level}
    </span>
  );
}

import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader({ active }: { active: "chat" | "dashboard" }) {
  const link = (href: string, label: string, key: string) => (
    <Link
      href={href}
      className={`rounded-md px-2.5 py-1.5 text-sm sm:px-3 ${active === key ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"}`}
    >
      {label}
    </Link>
  );
  return (
    <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center gap-2 px-3 py-3 sm:gap-3 sm:px-4">
        <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">A</div>
        <span className="hidden font-semibold sm:inline">AccessGuard RAG</span>
        <nav className="ml-auto flex items-center gap-1">
          {link("/", "Chat", "chat")}
          {link("/dashboard", "Dashboard", "dashboard")}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}

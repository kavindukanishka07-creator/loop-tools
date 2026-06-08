import { Link } from "@tanstack/react-router";
import { Infinity as InfinityIcon } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="grid place-items-center size-9 rounded-lg bg-gradient-hero shadow-glow text-primary-foreground transition-transform group-hover:scale-105">
            <InfinityIcon className="size-5" strokeWidth={2.5} />
          </span>
          <span className="font-display text-lg font-bold tracking-tight">
            LOOP <span className="text-gradient">TOOLS</span>
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          <Link to="/" hash="tools" className="text-muted-foreground hover:text-foreground transition-colors">
            Tools
          </Link>
          <Link to="/" hash="categories" className="text-muted-foreground hover:text-foreground transition-colors">
            Categories
          </Link>
          <Link to="/" hash="features" className="text-muted-foreground hover:text-foreground transition-colors">
            Features
          </Link>
          <Link to="/" hash="faq" className="text-muted-foreground hover:text-foreground transition-colors">
            FAQ
          </Link>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}

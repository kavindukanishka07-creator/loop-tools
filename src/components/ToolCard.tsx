import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { Tool } from "@/lib/tools";

export function ToolCard({ tool }: { tool: Tool }) {
  const Icon = tool.icon;
  return (
    <Link
      to="/tools/$slug"
      params={{ slug: tool.slug }}
      className="group relative flex flex-col gap-3 rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:border-primary/40 hover:shadow-elegant hover:-translate-y-0.5"
    >
      <div className="flex items-start justify-between">
        <div className="grid place-items-center size-11 rounded-lg bg-gradient-hero text-primary-foreground shadow-glow group-hover:scale-110 transition-transform">
          <Icon className="size-5" />
        </div>
        <span className="text-xs font-medium text-muted-foreground rounded-full border border-border px-2 py-0.5">
          {tool.category}
        </span>
      </div>
      <div>
        <h3 className="font-display font-semibold text-base">{tool.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{tool.description}</p>
      </div>
      <div className="mt-auto flex items-center gap-1 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
        Open tool <ArrowRight className="size-4" />
      </div>
    </Link>
  );
}

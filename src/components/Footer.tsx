import { Link } from "@tanstack/react-router";
import { Infinity as InfinityIcon } from "lucide-react";
import { tools, categories } from "@/lib/tools";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-gradient-subtle mt-24">
      <div className="container mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <span className="grid place-items-center size-9 rounded-lg bg-gradient-hero text-primary-foreground">
                <InfinityIcon className="size-5" strokeWidth={2.5} />
              </span>
              <span className="font-display text-lg font-bold">
                LOOP <span className="text-gradient">TOOLS</span>
              </span>
            </Link>
            <p className="mt-3 text-sm text-muted-foreground max-w-xs">
              Free online tools to work with PDFs, images, and more — all in your browser.
            </p>
          </div>
          {categories.map((cat) => (
            <div key={cat.key}>
              <h4 className="font-semibold text-sm mb-3">{cat.label}</h4>
              <ul className="space-y-2">
                {tools
                  .filter((t) => t.category === cat.key)
                  .map((t) => (
                    <li key={t.slug}>
                      <Link
                        to="/tools/$slug"
                        params={{ slug: t.slug }}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        {t.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 pt-6 border-t border-border/60 flex flex-col sm:flex-row justify-between gap-3 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} LOOP TOOLS. All tools free, forever.</p>
          <p>Built with care · No tracking · No uploads</p>
        </div>
      </div>
    </footer>
  );
}

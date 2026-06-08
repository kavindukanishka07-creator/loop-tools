import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Sparkles, Lock, Zap, Smartphone, Github, FileQuestion } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { tools, popularTools, categories } from "@/lib/tools";
import { ToolCard } from "@/components/ToolCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LOOP TOOLS — Free Online PDF & Image Tools" },
      {
        name: "description",
        content:
          "10+ free online tools to convert, merge, split, compress and resize PDFs and images. No login. No uploads. Works in your browser.",
      },
      { property: "og:title", content: "LOOP TOOLS — Free Online PDF & Image Tools" },
      {
        property: "og:description",
        content: "10+ free, fast, browser-based tools for PDFs and images.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const features = [
  { icon: Sparkles, title: "100% free", body: "Every tool is free, forever. No paywalls, no premium tiers." },
  { icon: Lock, title: "Private by design", body: "Files are processed in your browser. Nothing is uploaded." },
  { icon: Zap, title: "Blazing fast", body: "WebAssembly-powered. Most tasks finish in under a second." },
  { icon: Smartphone, title: "Works everywhere", body: "Fully responsive — works on mobile, tablet, and desktop." },
  { icon: FileQuestion, title: "No sign-up", body: "Just open a tool and start working. No account required." },
  { icon: Github, title: "Open standards", body: "Built on PDF.js, pdf-lib and the Web platform." },
];

const faqs = [
  {
    q: "Are LOOP TOOLS really free?",
    a: "Yes — every tool on LOOP TOOLS is 100% free with no hidden fees, watermarks, or premium tiers.",
  },
  {
    q: "Do I need to create an account?",
    a: "No account is needed. Just open any tool and start working immediately.",
  },
  {
    q: "Are my files safe?",
    a: "All processing happens locally in your browser. Files never leave your device, so your data stays private.",
  },
  {
    q: "Is there a file size limit?",
    a: "Because processing is local, limits depend on your device. Most files up to a few hundred MB work smoothly on modern browsers.",
  },
  {
    q: "Does it work on mobile?",
    a: "Yes — LOOP TOOLS is fully responsive and optimized for phones and tablets.",
  },
  {
    q: "Which browsers are supported?",
    a: "Latest versions of Chrome, Edge, Firefox, Safari, and Brave.",
  },
];

function HomePage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tools;
    return tools.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.keywords.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-subtle" />
        <div
          className="absolute -top-32 left-1/2 -translate-x-1/2 size-[600px] rounded-full bg-primary/20 blur-3xl -z-10"
          aria-hidden
        />
        <div className="container mx-auto max-w-6xl px-4 pt-20 pb-16 md:pt-28 md:pb-20 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-soft">
            <span className="size-1.5 rounded-full bg-success animate-pulse" />
            10+ free tools, 0 uploads
          </div>
          <h1 className="mt-6 text-4xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight">
            Tools that just <span className="text-gradient">work</span>.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base md:text-lg text-muted-foreground">
            Free online tools to convert, merge, split, compress, and resize PDFs and images.
            Lightning fast. Private. No sign-up.
          </p>

          <div className="relative mx-auto mt-10 max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tools — try 'merge', 'compress', 'qr'…"
              className="h-14 pl-12 pr-4 rounded-full border-border bg-card text-base shadow-elegant focus-visible:ring-primary/50"
            />
          </div>

          {query && (
            <p className="mt-3 text-sm text-muted-foreground">
              {filtered.length} {filtered.length === 1 ? "tool" : "tools"} match "{query}"
            </p>
          )}
        </div>
      </section>

      {/* Popular tools */}
      <section id="tools" className="container mx-auto max-w-6xl px-4 py-12 scroll-mt-20">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-display font-bold">
              {query ? "Search results" : "Popular tools"}
            </h2>
            <p className="text-muted-foreground mt-1">
              {query ? "Tools matching your search." : "The most-used tools, ready in a click."}
            </p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(query ? filtered : popularTools()).map((t) => (
            <ToolCard key={t.slug} tool={t} />
          ))}
        </div>
      </section>

      {/* Categories */}
      {!query && (
        <section id="categories" className="container mx-auto max-w-6xl px-4 py-12 scroll-mt-20">
          <h2 className="text-2xl md:text-3xl font-display font-bold mb-6">Browse by category</h2>
          <div className="space-y-10">
            {categories.map((cat) => {
              const list = tools.filter((t) => t.category === cat.key);
              return (
                <div key={cat.key}>
                  <div className="flex items-baseline justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-display font-semibold">{cat.label}</h3>
                      <p className="text-sm text-muted-foreground">{cat.description}</p>
                    </div>
                    <span className="text-sm text-muted-foreground">{list.length} tools</span>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {list.map((t) => (
                      <ToolCard key={t.slug} tool={t} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Features */}
      <section id="features" className="container mx-auto max-w-6xl px-4 py-16 scroll-mt-20">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-display font-bold">Why LOOP TOOLS</h2>
          <p className="text-muted-foreground mt-2">
            Built around speed, privacy, and zero friction.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 mt-10">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-elegant"
            >
              <div className="grid place-items-center size-10 rounded-lg bg-accent text-accent-foreground">
                <f.icon className="size-5" />
              </div>
              <h3 className="mt-4 font-display font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="container mx-auto max-w-3xl px-4 py-16 scroll-mt-20">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-display font-bold">Frequently asked questions</h2>
          <p className="text-muted-foreground mt-2">Everything you wanted to know.</p>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left font-medium">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* CTA */}
      <section className="container mx-auto max-w-5xl px-4 py-12">
        <div className="rounded-2xl bg-gradient-hero p-8 md:p-12 text-center shadow-elegant">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-primary-foreground">
            Ready when you are.
          </h2>
          <p className="mt-2 text-primary-foreground/85">
            Pick a tool and get it done in seconds.
          </p>
          <Link
            to="/"
            hash="tools"
            className="mt-6 inline-flex items-center rounded-full bg-background text-foreground px-6 py-3 font-medium hover:scale-105 transition-transform"
          >
            Browse all tools
          </Link>
        </div>
      </section>
    </>
  );
}

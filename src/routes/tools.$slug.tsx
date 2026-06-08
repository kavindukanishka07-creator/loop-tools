import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ShieldCheck, Zap, Lock } from "lucide-react";
import { getToolBySlug, tools } from "@/lib/tools";
import { PdfToJpg } from "@/components/tools/PdfToJpg";
import { JpgToPdf } from "@/components/tools/JpgToPdf";
import { PdfMerge } from "@/components/tools/PdfMerge";
import { PdfSplit } from "@/components/tools/PdfSplit";
import { PdfCompress } from "@/components/tools/PdfCompress";
import { ImageCompressor } from "@/components/tools/ImageCompressor";
import { ImageConverter } from "@/components/tools/ImageConverter";
import { ImageResizer } from "@/components/tools/ImageResizer";
import { QrCodeGenerator } from "@/components/tools/QrCodeGenerator";
import { ToolCard } from "@/components/ToolCard";

export const Route = createFileRoute("/tools/$slug")({
  loader: ({ params }) => {
    const tool = getToolBySlug(params.slug);
    if (!tool) throw notFound();
    return { tool };
  },
  head: ({ loaderData }) => {
    const tool = loaderData?.tool;
    if (!tool) return {};
    const title = `${tool.name} — Free Online Tool · LOOP TOOLS`;
    return {
      meta: [
        { title },
        { name: "description", content: tool.longDescription },
        { name: "keywords", content: tool.keywords },
        { property: "og:title", content: title },
        { property: "og:description", content: tool.longDescription },
        { property: "og:url", content: `/tools/${tool.slug}` },
        { property: "og:type", content: "website" },
      ],
      links: [{ rel: "canonical", href: `/tools/${tool.slug}` }],
    };
  },
  component: ToolPage,
  notFoundComponent: () => (
    <div className="container mx-auto max-w-2xl py-20 text-center">
      <h1 className="text-3xl font-display font-bold">Tool not found</h1>
      <Link to="/" className="mt-4 inline-block text-primary">← Back to all tools</Link>
    </div>
  ),
});

function renderTool(slug: string) {
  switch (slug) {
    case "pdf-to-jpg": return <PdfToJpg />;
    case "jpg-to-pdf": return <JpgToPdf />;
    case "pdf-merge": return <PdfMerge />;
    case "pdf-split": return <PdfSplit />;
    case "pdf-compress": return <PdfCompress />;
    case "image-compressor": return <ImageCompressor />;
    case "png-to-jpg": return <ImageConverter from="png" to="jpg" />;
    case "jpg-to-png": return <ImageConverter from="jpg" to="png" />;
    case "image-resizer": return <ImageResizer />;
    case "qr-code-generator": return <QrCodeGenerator />;
    default: return null;
  }
}

function ToolPage() {
  const { tool } = Route.useLoaderData();
  const Icon = tool.icon;
  const related = tools.filter((t) => t.category === tool.category && t.slug !== tool.slug).slice(0, 3);

  return (
    <>
      <section className="border-b border-border bg-gradient-subtle">
        <div className="container mx-auto max-w-4xl px-4 py-10">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="size-4" /> All tools
          </Link>
          <div className="flex items-start gap-4 mt-5">
            <div className="grid place-items-center size-14 rounded-xl bg-gradient-hero text-primary-foreground shadow-glow shrink-0">
              <Icon className="size-7" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight">
                {tool.name}
              </h1>
              <p className="mt-2 text-muted-foreground max-w-2xl">{tool.longDescription}</p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-card border border-border px-3 py-1">
              <ShieldCheck className="size-3.5 text-success" /> 100% private
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-card border border-border px-3 py-1">
              <Zap className="size-3.5 text-primary" /> Browser-side
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-card border border-border px-3 py-1">
              <Lock className="size-3.5 text-warning" /> No sign-up
            </span>
          </div>
        </div>
      </section>

      <section className="container mx-auto max-w-3xl px-4 py-10">
        <div className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-elegant">
          {renderTool(tool.slug)}
        </div>
      </section>

      {related.length > 0 && (
        <section className="container mx-auto max-w-6xl px-4 py-10">
          <h2 className="text-xl font-display font-semibold mb-4">Related tools</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((t) => (
              <ToolCard key={t.slug} tool={t} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

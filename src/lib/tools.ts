import {
  FileImage,
  FileText,
  Combine,
  Scissors,
  Minimize2,
  ImageDown,
  Replace,
  Maximize2,
  QrCode,
  type LucideIcon,
} from "lucide-react";

export type ToolCategory = "PDF" | "Image" | "Utility";

export interface Tool {
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  category: ToolCategory;
  icon: LucideIcon;
  popular?: boolean;
  keywords: string;
}

export const tools: Tool[] = [
  {
    slug: "pdf-to-jpg",
    name: "PDF to JPG",
    description: "Convert each page of a PDF into a high-quality JPG image.",
    longDescription:
      "Turn PDF documents into JPG images right in your browser. Each page becomes a separate image you can download instantly. No watermarks, no uploads to a server.",
    category: "PDF",
    icon: FileImage,
    popular: true,
    keywords: "pdf to jpg, pdf to image, convert pdf",
  },
  {
    slug: "jpg-to-pdf",
    name: "JPG to PDF",
    description: "Combine JPG or PNG images into a single PDF document.",
    longDescription:
      "Drop in one or more images and get back a clean, printable PDF. Reorder pages, choose page size, and download — all locally in your browser.",
    category: "PDF",
    icon: FileText,
    popular: true,
    keywords: "jpg to pdf, image to pdf, convert image",
  },
  {
    slug: "pdf-merge",
    name: "PDF Merge",
    description: "Merge multiple PDF files into one single document.",
    longDescription:
      "Combine PDFs in any order into a single file. Drag and drop, reorder, then download. Files never leave your device.",
    category: "PDF",
    icon: Combine,
    popular: true,
    keywords: "pdf merge, combine pdf, join pdf",
  },
  {
    slug: "pdf-split",
    name: "PDF Split",
    description: "Split a PDF into individual pages or custom ranges.",
    longDescription:
      "Break a PDF apart into separate documents — by page, by range, or one page per file. Fast, private, and free.",
    category: "PDF",
    icon: Scissors,
    keywords: "pdf split, separate pdf pages",
  },
  {
    slug: "pdf-compress",
    name: "PDF Compress",
    description: "Reduce PDF file size while keeping quality readable.",
    longDescription:
      "Shrink large PDFs for email and the web. We re-encode embedded images and strip metadata to slim files down — instantly, in your browser.",
    category: "PDF",
    icon: Minimize2,
    keywords: "pdf compress, reduce pdf size",
  },
  {
    slug: "image-compressor",
    name: "Image Compressor",
    description: "Compress JPG, PNG, and WebP images without visible quality loss.",
    longDescription:
      "Drop in any image and choose a target size. Perfect for web pages, blog posts, and email attachments.",
    category: "Image",
    icon: ImageDown,
    popular: true,
    keywords: "image compressor, compress jpg, compress png",
  },
  {
    slug: "png-to-jpg",
    name: "PNG to JPG",
    description: "Convert PNG images to JPG with adjustable quality.",
    longDescription:
      "Convert transparent PNGs into smaller JPG files with a chosen background color and quality setting.",
    category: "Image",
    icon: Replace,
    keywords: "png to jpg, convert png",
  },
  {
    slug: "jpg-to-png",
    name: "JPG to PNG",
    description: "Convert JPG images to lossless PNG format.",
    longDescription:
      "Turn JPG photos into PNG files for editing, screenshots, or anywhere you need lossless quality.",
    category: "Image",
    icon: Replace,
    keywords: "jpg to png, convert jpg",
  },
  {
    slug: "image-resizer",
    name: "Image Resizer",
    description: "Resize images to any width or height, locked or free.",
    longDescription:
      "Quickly resize images for social media, websites, or print. Lock the aspect ratio or set custom dimensions.",
    category: "Image",
    icon: Maximize2,
    popular: true,
    keywords: "image resizer, resize photo",
  },
  {
    slug: "qr-code-generator",
    name: "QR Code Generator",
    description: "Generate beautiful QR codes for URLs, text, and more.",
    longDescription:
      "Create high-resolution QR codes for any link or text. Pick colors, sizes, and error-correction levels — download as PNG.",
    category: "Utility",
    icon: QrCode,
    popular: true,
    keywords: "qr code generator, create qr code",
  },
];

export const getToolBySlug = (slug: string) => tools.find((t) => t.slug === slug);
export const popularTools = () => tools.filter((t) => t.popular);
export const toolsByCategory = (category: ToolCategory) =>
  tools.filter((t) => t.category === category);

export const categories: { key: ToolCategory; label: string; description: string }[] = [
  { key: "PDF", label: "PDF Tools", description: "Convert, merge, split, and compress PDFs." },
  { key: "Image", label: "Image Tools", description: "Resize, compress, and convert images." },
  { key: "Utility", label: "Utilities", description: "Handy generators and helpers." },
];

import { pageMetadata } from "@/lib/page-metadata";

// page.tsx は "use client" で metadata を出せないので、この layout で出す
export const metadata = pageMetadata(
  "Film — TAKUTO SUZUKI",
  "Short films by Takuto Suzuki.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

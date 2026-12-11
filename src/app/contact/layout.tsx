import { pageMetadata } from "@/lib/page-metadata";

// page.tsx は "use client" で metadata を出せないので、この layout で出す
export const metadata = pageMetadata(
  "Contact — TAKUTO SUZUKI",
  "Contact Takuto Suzuki for photography work and inquiries.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

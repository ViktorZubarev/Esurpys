import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Countries Guide",
  description: "Browse immigration overviews and visa guides for the United States, United Kingdom, Germany, Canada, Australia, and the Netherlands.",
};

export default function SectionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
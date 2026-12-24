import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compare 6 Countries",
  description: "Compare immigration pathways across the USA, UK, Germany, Canada, Australia, and the Netherlands based on your profile.",
};

export default function SectionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
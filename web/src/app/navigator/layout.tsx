import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Visa Navigator",
  description: "Choose a country visa quiz or compare all 6 destinations side by side to find the strongest immigration route for your profile.",
};

export default function SectionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
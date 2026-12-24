import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Germany Visa Quiz",
  description: "Check Germany immigration routes (EU Blue Card, Chancenkarte points, Skilled Worker, Ausbildung, Student) with legal threshold checks.",
};

export default function SectionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
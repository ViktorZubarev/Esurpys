import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Esurpys",
  description: "Learn how Esurpys structures immigration guides, interactive eligibility quizzes, and transparent official-source navigation.",
};

export default function SectionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
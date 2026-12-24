import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "USA Visa Quiz",
  description: "Check U.S. visa pathways (O-1A, EB-1A, EB-2 NIW, H-1B, L-1, E-2, F-1) with requirements, blockers, and an optional AI advisor.",
};

export default function SectionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
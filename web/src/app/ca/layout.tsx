import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Canada Visa Quiz",
  description: "Evaluate Canada immigration routes (Express Entry, French draws, PNP, Study Permit, PGWP, IEC) with updated rules and clear gaps.",
};

export default function SectionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
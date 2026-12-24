import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Netherlands Visa Quiz",
  description: "Check Netherlands residence pathways (HSM, EU Blue Card, Orientation Year, DAFT, Student) with IND sponsor and salary tier checks.",
};

export default function SectionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
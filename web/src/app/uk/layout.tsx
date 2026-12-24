import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "UK Visa Quiz",
  description: "Explore United Kingdom visa routes (Skilled Worker, Global Talent, Innovator Founder, Student, Youth Mobility) with clear eligibility checks.",
};

export default function SectionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
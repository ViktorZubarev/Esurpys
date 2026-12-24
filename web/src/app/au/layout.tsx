import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Australia Visa Quiz",
  description: "Explore Australia visa options (189, 190, 491, 482, National Innovation 858, 417/462, Student) with age and eligibility checks.",
};

export default function SectionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
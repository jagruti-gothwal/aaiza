import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About AAIZA FOOD TRADING FZCO | Our Story & Consistency in Quality",
  description: "Learn about AAIZA FOOD TRADING FZCO's journey in Dubai, our commitment to international Halal quality standards, and global confectionery trading.",
  keywords: ["about AAIZA FOOD TRADING FZCO", "dubai confectionery trading", "export quality food", "AAIZA FOOD TRADING FZCO mission"],
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

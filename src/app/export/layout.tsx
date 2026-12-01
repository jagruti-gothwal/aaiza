import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Export & Logistics | AAIZA FOOD TRADING FZCO Global Reach",
  description: "AAIZA FOOD TRADING FZCO's Dubai export desk provides seamless FCL & LCL logistics, competitive FOB/CIF pricing, and reliable delivery to 25+ countries worldwide.",
  keywords: ["confectionery export logistics", "dubai food export", "bulk orders international", "AAIZA FOOD TRADING FZCO supply chain"],
};

export default function ExportLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

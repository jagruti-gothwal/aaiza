import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AAIZA FOOD TRADING FZCO Products | High-Quality Candy, Biscuits & Chocolates",
  description: "Browse the extensive export product catalog of AAIZA FOOD TRADING FZCO. Quality-sourced lollipops, fruit candies, cream biscuits, cookies, wafers, and chocolates shipped worldwide from Dubai.",
  keywords: ["lollipops", "candies", "biscuits", "chocolates", "confectionery catalog", "dubai confectionery export"],
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

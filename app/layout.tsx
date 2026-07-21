import type { Metadata } from "next";
import "./globals.css";
import WandCursor from "@/components/WandCursor";
import FlyingOwls from "@/components/FlyingOwls";
import DeliveryOwl from "@/components/DeliveryOwl";
import DeliveryTrain from "@/components/DeliveryTrain";
import DeliveryHat from "@/components/DeliveryHat";
import DeliverySpellbook from "@/components/DeliverySpellbook";
import DeliverySnitch from "@/components/DeliverySnitch";

export const metadata: Metadata = {
  title: "Nitin — Portfolio",
  description: "Interactive portfolio showcasing skills in software engineering, data, and design.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <FlyingOwls />
        {children}
        <DeliveryOwl />
        <DeliveryTrain />
        <DeliveryHat />
        <DeliverySpellbook />
        <DeliverySnitch />
        <WandCursor />
      </body>
    </html>
  );
}

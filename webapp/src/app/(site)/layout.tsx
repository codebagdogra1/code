import type { Viewport } from "next";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { WhatsAppFab } from "@/components/site/WhatsAppFab";
import { MetaPixel } from "@/components/site/MetaPixel";
import { Analytics } from "@/components/site/Analytics";

// Phones tint the browser bar with the brand navy.
export const viewport: Viewport = { themeColor: "#0b1437" };

// Every public page: the `.site` world, shared header/footer, WhatsApp button,
// and the Meta Pixel (public pages only).
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <WhatsAppFab />
      <MetaPixel />
      <Analytics />
    </div>
  );
}

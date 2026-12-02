import type { Metadata } from "next";
import { createClient } from "@/supabase/server";
import { StoreHeader } from "@/components/store/StoreHeader";
import { StoreFooter } from "@/components/store/StoreFooter";
import { HomeHero } from "@/components/home/HomeHero";
import { TrustBar } from "@/components/home/TrustBar";
import { ProductSection } from "@/components/home/ProductSection";
import { SupportSections } from "@/components/home/SupportSections";

export const metadata: Metadata = {
  title: "Yobby Kicks | Second-hand Shoes in Mwihoko, Kenya",
  description:
    "Shop second-hand shoes for men, women and kids at Yobby Kicks in Mwihoko, Kenya. Browse available pairs and order via WhatsApp.",
};

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const params = await searchParams;
  const supabase: any = await createClient();

  let query = supabase
    .from("products")
    .select(`*, product_images(*)`)
    .eq("status", "available")
    .gt("stock_quantity", 0)
    .order("created_at", { ascending: false });

  if (params.category && params.category !== "all") {
    query = query.eq("category", params.category);
  }
  if (params.q) {
    query = query.ilike("name", `%${params.q}%`);
  }

  const { data: products, error } = await query;
  if (error) console.error("Error fetching products:", error);

  const { data: settings } = await supabase.from("settings").select("*");
  const settingsMap = new Map<string, string>(
    settings?.map((s: any) => [s.key, s.value] as [string, string]) || []
  );

  const businessName = settingsMap.get("business_name") || "Your Business";
  const businessCategory = settingsMap.get("business_category") || "Online Store";
  const description =
    settingsMap.get("shop_description") ||
    "Quality footwear. Carefully selected. Ready for you.";
  const location = settingsMap.get("location") || "Kenya";
  const whatsapp = settingsMap.get("whatsapp_number");

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <StoreHeader settings={settingsMap} />
      <main className="flex-1">
        <HomeHero
          products={products}
          businessName={businessName}
          businessCategory={businessCategory}
          description={description}
          location={location}
          whatsapp={whatsapp}
        />
        <TrustBar />
        <ProductSection products={products} whatsapp={whatsapp} businessName={businessName} />
        <SupportSections whatsapp={whatsapp} />
      </main>
      <StoreFooter settings={settingsMap} />
    </div>
  );
}

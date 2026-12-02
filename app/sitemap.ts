import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://yobby-kicks.vercel.app";
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
  const { data, error } = await supabase
    .from("products")
    .select("id, updated_at")
    .eq("status", "available")
    .gt("stock_quantity", 0);

  if (error) console.error("Could not fetch products for sitemap:", error.message);

  return [
    { url: `${base}/` },
    ...(data || []).map((product) => ({
      url: `${base}/product/${encodeURIComponent(product.id)}`,
      ...(product.updated_at ? { lastModified: new Date(product.updated_at) } : {}),
    })),
  ];
}

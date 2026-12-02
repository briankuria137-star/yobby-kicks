import { createClient } from "@/supabase/server";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/store/ProductDetail";
import { RelatedProducts } from "@/components/store/RelatedProducts";
import { StoreHeader } from "@/components/store/StoreHeader";
import { StoreFooter } from "@/components/store/StoreFooter";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase: any = await createClient();

  const { data: product } = await supabase
    .from("products")
    .select("name, description, size, product_images(image_url, display_order)")
    .eq("id", id)
    .single();

  if (!product) return { title: "Product not found | Yobby Kicks" };

  const title = `${product.name} | Yobby Kicks`;
  const description = product.description?.trim() ||
    `${product.name}${product.size ? `, size ${product.size}` : ""}. Browse this pair at Yobby Kicks in Mwihoko and ask about availability via WhatsApp.`;
  const url = `/product/${encodeURIComponent(id)}`;
  const image = [...(product.product_images || [])]
    .sort((a: any, b: any) => a.display_order - b.display_order)[0]?.image_url;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "Yobby Kicks", type: "website", ...(image ? { images: [image] } : {}) },
    twitter: { card: image ? "summary_large_image" : "summary", title, description, ...(image ? { images: [image] } : {}) },
  };
}
export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase: any = await createClient();

  const { data: product } = await supabase
    .from("products")
    .select(`*, product_images(*)`)
    .eq("id", id)
    .single();

  if (!product) {
    notFound();
  }

  const [{ data: settings }, { data: relatedProducts }] =
    await Promise.all([
      supabase.from("settings").select("*"),

      supabase
        .from("products")
        .select(
          `
            id,
            name,
            price,
            category,
            product_images (
              id,
              image_url,
              display_order
            )
          `
        )
        .eq("status", "available")
        .gt("stock_quantity", 0)
        .eq("category", product.category)
        .neq("id", id)
        .order("created_at", { ascending: false })
        .limit(4),
    ]);

  const settingsMap = new Map<string, string>(
    settings?.map(
      (s: any) => [s.key, s.value] as [string, string]
    ) || []
  );

  const productUrl = `https://yobby-kicks.vercel.app/product/${encodeURIComponent(id)}`;
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    ...(product.description ? { description: product.description } : {}),
    ...(product.product_images?.length ? { image: product.product_images.map((image: any) => image.image_url) } : {}),
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "KES",
      price: product.price,
      availability: product.status === "available" && product.stock_quantity > 0
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      ...(product.condition === "new" ? { itemCondition: "https://schema.org/NewCondition" } :
        ["excellent", "good", "fair"].includes(product.condition) ? { itemCondition: "https://schema.org/UsedCondition" } : {}),
    },
  };

  return (
    <div className="min-h-screen flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema).replace(/</g, "\\u003c") }} />
      <StoreHeader settings={settingsMap} />

      <main className="flex-1 bg-cream">
        <ProductDetail
          product={product}
          settings={settingsMap}
        />

        <div className="border-t border-black/10">
          <RelatedProducts products={relatedProducts || []} />
        </div>
      </main>

      <StoreFooter settings={settingsMap} />
    </div>
  );
}

import { ProductGrid } from "@/components/store/ProductGrid";
import { SearchFilters } from "@/components/store/SearchFilters";
import { Sparkles } from "lucide-react";
import type { Product, ProductImage } from "@/types";

type ShopProduct = Product & { product_images?: ProductImage[] };

type ProductSectionProps = {
  products: ShopProduct[] | null;
  whatsapp?: string;
  businessName: string;
};

export function ProductSection({ products, whatsapp, businessName }: ProductSectionProps) {
  return (
        <section id="shop" className="luxury-container py-16 md:py-20 lg:py-24">

          <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-accent">
                The collection
              </p>

              <h2 className="mt-2 text-3xl font-black tracking-[-0.045em] sm:text-4xl">
                                {products && products.length > 0 ? "Available now" : "New arrivals"}
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-6 text-muted">
                Browse our current selection. Every pair is subject to
                availability.
              </p>
            </div>

            <div className="rounded-full border border-black/10 bg-black/[0.025] px-4 py-2 text-[9px] font-black uppercase tracking-[0.16em] text-muted">
              {products?.length || 0}{" "}
              {(products?.length || 0) === 1 ? "pair" : "pairs"} available
            </div>
          </div>

      <SearchFilters />

          {products && products.length > 0 ? (
        <ProductGrid products={products} whatsapp={whatsapp} businessName={businessName} />
          ) : (
            <div className="rounded-[1.75rem] border border-white/10 bg-surface/90 px-6 py-20 text-center shadow-[0_18px_70px_rgba(0,0,0,0.12)] backdrop-blur-xl">
              <Sparkles className="mx-auto h-8 w-8 text-accent" />

              <h3 className="mt-4 text-lg font-bold">
                No pairs found
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-muted">
                There are currently no available pairs in this category.
                Check back soon for fresh arrivals.
              </p>

              <a
                href="/"
                className="mt-6 inline-flex rounded-full bg-ink px-7 py-3.5 text-xs font-black uppercase tracking-[0.14em] text-white shadow-[0_12px_35px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_45px_rgba(0,0,0,0.26)]"
              >
                View all shoes
              </a>
            </div>
          )}

        </section>
  );
}

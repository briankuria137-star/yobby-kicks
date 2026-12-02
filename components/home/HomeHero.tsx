import type { Product } from "@/types";
import { FeaturedProductPanel } from "@/components/home/FeaturedProduct";
import { HeroIntro } from "@/components/home/HeroIntro";

type HomeProduct = Product & { product_images?: { image_url: string }[] };

type HomeHeroProps = {
  products: HomeProduct[] | null;
  businessName: string;
  businessCategory: string;
  description: string;
  location: string;
  whatsapp?: string;
};

export function HomeHero(props: HomeHeroProps) {
  const { products, businessName, businessCategory, description, location, whatsapp } = props;

  return (
        <section className="relative isolate overflow-hidden bg-[#07070A] text-[#F4F4F5] shadow-[0_35px_120px_rgba(0,0,0,0.28)]">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-violet-600/[0.11] blur-3xl" />
            <div className="absolute -right-32 top-1/4 h-[34rem] w-[34rem] rounded-full bg-fuchsia-500/[0.07] blur-3xl" />
            <div className="absolute inset-0 yk-grid opacity-30" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_12%,rgba(0,0,0,0.62)_100%)]" />
          </div>

          <div className="luxury-container relative">
            <div className="grid min-h-[600px] items-center gap-14 py-20 md:grid-cols-[1.02fr_0.98fr] md:py-24 lg:min-h-[680px]">

              <HeroIntro
                location={location}
                businessCategory={businessCategory}
                description={description}
                whatsapp={whatsapp}
              />
              <FeaturedProductPanel products={products} businessName={businessName} />
            </div>
          </div>
        </section>
  );
}

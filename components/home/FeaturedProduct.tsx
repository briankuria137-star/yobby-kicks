import { ArrowUpRight, Sparkles } from "lucide-react";
import type { Product } from "@/types";

type FeaturedProduct = Product & { product_images?: { image_url: string }[] };

type FeaturedProductProps = { products: FeaturedProduct[] | null; businessName: string };

export function FeaturedProductPanel({ products, businessName }: FeaturedProductProps) {
  return (
              <div className="relative hidden md:block animate-cinematic-delay">
                {products?.[0]?.product_images?.[0]?.image_url ? (
                  <div className="relative mx-auto w-full max-w-[500px]">
                    <div className="absolute -inset-8 rounded-[3rem] bg-violet-500/[0.07] blur-3xl" />

                    <div className="relative">
                      <div className="absolute -right-4 -top-4 z-10 rounded-full border border-white/10 bg-black/70 px-4 py-2.5 shadow-[0_12px_35px_rgba(0,0,0,0.3)] backdrop-blur-xl">
                        <p className="text-[8px] font-black uppercase tracking-[0.2em] text-accent">
                          Featured / 001
                        </p>
                      </div>

                      <a href={`/product/${products[0].id}`} aria-label={`View ${products[0].name}`} className="group overflow-hidden rounded-[2.75rem] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 border border-white/10 bg-white/[0.045] p-3 shadow-[0_40px_120px_rgba(0,0,0,0.58)] backdrop-blur-xl transition-all duration-700 hover:-translate-y-2 hover:border-white/20 hover:shadow-[0_50px_145px_rgba(0,0,0,0.68)]">
                        <div className="relative aspect-[0.88] overflow-hidden rounded-[2.25rem] bg-white">
                          <img
                            src={products[0].product_images[0].image_url}
                            alt={products[0].name}
                            className="h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.045]"
                          />

                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent opacity-90 transition-opacity duration-700 group-hover:opacity-100" />

                          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                            <div>
                              <p className="text-[8px] font-black uppercase tracking-[0.22em] text-white/60">
                                {products[0].stock_quantity <= 2 ? `Only ${products[0].stock_quantity} ${products[0].stock_quantity === 1 ? "pair" : "pairs"} left` : "Available now"}
                              </p>
                              <p className="mt-1 text-lg font-black text-white">
                                {products[0].name}
                              </p>
                            </div>

                            <p className="shrink-0 text-lg font-black text-accent">
                              KSh {Number(products[0].price).toLocaleString()}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-white/5 px-3 pb-2 pt-4">
                          <p className="yk-number">{businessName}</p>
                          <span className="flex items-center gap-1 text-[8px] font-black uppercase tracking-[0.18em] text-white/50">
                            Explore
                            <ArrowUpRight className="h-3 w-3" />
                          </span>
                        </div>
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="mx-auto flex aspect-square w-full max-w-[420px] items-center justify-center rounded-[2.5rem] border border-white/10 bg-white/[0.04]">
                    <div className="text-center">
                      <Sparkles className="mx-auto mb-4 h-8 w-8 text-accent" />
                      <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50">
                        {businessName}
                      </p>
                    </div>
                  </div>
                )}
              </div>
  );
}

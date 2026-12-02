import { MessageCircle, ShieldCheck, Sparkles, Truck } from "lucide-react";

export function TrustBar() {
  return (
        <section className="border-b border-white/10 bg-surface/95 shadow-[0_10px_40px_rgba(0,0,0,0.06)]">
          <div className="luxury-container">
            <div className="grid grid-cols-2 divide-x divide-black/10 md:grid-cols-4">

              <div className="flex items-center gap-3 px-3 py-5 md:px-6">
                <ShieldCheck className="h-5 w-5 text-accent" />
                <div>
                  <p className="text-xs font-bold">Quality checked</p>
                  <p className="mt-0.5 text-[10px] text-muted">
                    Carefully selected
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 px-3 py-5 md:px-6">
                <MessageCircle className="h-5 w-5 text-accent" />
                <div>
                  <p className="text-xs font-bold">Easy ordering</p>
                  <p className="mt-0.5 text-[10px] text-muted">
                    Order via WhatsApp
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 px-3 py-5 md:px-6">
                <Truck className="h-5 w-5 text-accent" />
                <div>
                  <p className="text-xs font-bold">Delivery options</p>
                  <p className="mt-0.5 text-[10px] text-muted">
                    Ask us about delivery
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 px-3 py-5 md:px-6">
                <Sparkles className="h-5 w-5 text-accent" />
                <div>
                  <p className="text-xs font-bold">Fresh arrivals</p>
                  <p className="mt-0.5 text-[10px] text-muted">
                    New pairs added regularly
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>
  );
}

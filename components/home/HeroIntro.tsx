import { ArrowUpRight, MessageCircle } from "lucide-react";

type HeroIntroProps = {
  location: string;
  businessCategory: string;
  description: string;
  whatsapp?: string;
};

export function HeroIntro({ location, businessCategory, description, whatsapp }: HeroIntroProps) {
  return (
              <div className="max-w-2xl animate-cinematic">
                <div className="yk-status mb-6">{location}</div>

                <div className="mb-6 flex items-center gap-3">
                  <span className="h-px w-10 bg-accent" />
                  <span className="text-[9px] font-black uppercase tracking-[0.28em] text-white/60">
                    {businessCategory}
                  </span>
                </div>

                <h1 className="text-balance text-5xl font-black leading-[0.9] tracking-[-0.065em] sm:text-6xl md:text-7xl lg:text-[6rem]">
                  Step into
                  <span className="block bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent">
                    something
                  </span>
                  <span className="block text-accent">better.</span>
                </h1>

                <p className="mt-8 max-w-xl text-sm leading-7 text-white/60 sm:text-base md:text-[1.05rem]">
                  {description}
                </p>

                <div className="mt-10 flex flex-wrap gap-3">
                  <a href="#shop" className="luxury-button group shadow-[0_14px_40px_rgba(139,92,246,0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(139,92,246,0.32)] active:translate-y-0">
                    Shop collection
                    <ArrowUpRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>

                  {whatsapp && (
                    <a
                      href={`https://wa.me/${whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-[0_12px_35px_rgba(0,0,0,0.18)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.08] hover:shadow-[0_20px_45px_rgba(0,0,0,0.28)] active:translate-y-0"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp us
                    </a>
                  )}
                </div>

                <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-7">
                  <div>
                    <p className="yk-number">01 / Selection</p>
                    <p className="mt-1 text-[10px] text-white/50">Carefully selected pairs</p>
                  </div>

                  <div className="hidden h-7 w-px bg-white/10 sm:block" />

                  <div>
                    <p className="yk-number">02 / Ordering</p>
                    <p className="mt-1 text-[10px] text-white/50">Simple WhatsApp ordering</p>
                  </div>

                  <div className="hidden h-7 w-px bg-white/10 sm:block" />

                  <div>
                    <p className="yk-number">03 / Delivery</p>
                    <p className="mt-1 text-[10px] text-white/50">Ask about available options</p>
                  </div>
                </div>
              </div>
  );
}

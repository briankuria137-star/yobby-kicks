import { MessageCircle } from "lucide-react";

type SupportSectionsProps = { whatsapp?: string };

export function SupportSections({ whatsapp }: SupportSectionsProps) {
  return (
        <section className="relative isolate overflow-hidden border-y border-white/10 bg-[#09090B] text-white shadow-[0_-20px_80px_rgba(0,0,0,0.16)]">
          <div className="luxury-container relative py-16 md:py-20">
            <div className="relative flex flex-col gap-8 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035] px-6 py-8 shadow-[0_25px_80px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:px-8 md:flex-row md:items-center md:justify-between md:px-10 md:py-10">

              <div className="relative z-10 max-w-2xl">
                <p className="eyebrow text-accent">
                  Need help choosing?
                </p>

                <h2 className="mt-3 text-3xl font-black tracking-[-0.045em] sm:text-4xl">
                  We are happy to help.
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-7 text-white/50 sm:text-base">
                  Ask about sizing, condition, availability, pricing or
                  delivery before placing your order.
                </p>
              </div>

              {whatsapp && (
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative z-10 inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-xs font-black uppercase tracking-[0.14em] text-white shadow-[0_16px_45px_rgba(139,92,246,0.26)] transition-all duration-300 hover:-translate-y-1 hover:bg-violet-400 hover:shadow-[0_24px_60px_rgba(139,92,246,0.38)] active:translate-y-0"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat with us
                </a>
              )}

            </div>
          </div>
        {/* QR CODE */}
        <section className="border-y border-white/10 bg-surface/95">
          <div className="luxury-container py-14 md:py-16">
            <div className="flex flex-col items-center justify-between gap-8 rounded-[2rem] border border-white/10 bg-black/[0.025] p-6 shadow-[0_18px_70px_rgba(0,0,0,0.08)] sm:p-8 md:flex-row md:p-10">
              <div className="max-w-xl">
                <p className="eyebrow text-accent">
                  Scan & shop
                </p>
                <h2 className="mt-3 text-2xl font-black tracking-[-0.04em] sm:text-3xl">
                  Take Yobby Kicks with you.
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted">
                  Scan the QR code to open our online catalogue and browse the latest available pairs.
                </p>
              </div>

              <a
                href="/qr/yobby-kicks.png"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Yobby Kicks QR code"
                className="group shrink-0 rounded-[1.5rem] border border-black/10 bg-white p-3 shadow-[0_18px_50px_rgba(0,0,0,0.12)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_25px_65px_rgba(0,0,0,0.18)]"
              >
                <img
                  src="/qr/yobby-kicks.png"
                  alt="Yobby Kicks QR code"
                  className="h-40 w-40 sm:h-44 sm:w-44"
                />
              </a>
            </div>
          </div>
        </section>

        </section>
  );
}

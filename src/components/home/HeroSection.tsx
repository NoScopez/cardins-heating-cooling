import Image from "next/image";
import { siteConfig, trustBadges } from "@/lib/site";
import { PhoneIcon } from "@/components/icons";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-navy">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-navy-light/30 via-transparent to-transparent" />
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-red/10 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="animate-fade-up text-center lg:text-left">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-gold sm:text-sm">
              <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-gold" />
              Locally Owned · {siteConfig.location}
            </div>

            <h1 className="text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
              Reliable Heating & Cooling Services in{" "}
              <span className="text-gold">West Monroe, LA</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg lg:mx-0 lg:text-xl lg:leading-relaxed">
              {siteConfig.name} provides honest HVAC repair, replacement,
              installation, and maintenance for homes and businesses across{" "}
              {siteConfig.serviceArea}.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-brand-red px-7 py-4 text-base font-bold text-white shadow-lg shadow-brand-red/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-red-dark hover:shadow-xl hover:shadow-brand-red/40"
              >
                <PhoneIcon className="h-5 w-5" />
                Call {siteConfig.phone}
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-xl border-2 border-gold/40 bg-gold/10 px-7 py-4 text-base font-bold text-gold transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/60 hover:bg-gold/20"
              >
                Get a Free Quote
              </a>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:max-w-2xl">
              {trustBadges.map((badge, i) => (
                <div
                  key={badge.label}
                  className="animate-fade-up rounded-xl border border-white/10 bg-white/5 px-3 py-3.5 text-center backdrop-blur-sm transition-colors hover:border-gold/25 hover:bg-white/10"
                  style={{ animationDelay: `${400 + i * 80}ms` }}
                >
                  <p className="text-xs font-bold leading-tight text-white sm:text-sm">
                    {badge.label}
                  </p>
                  <p className="mt-1 text-[10px] leading-snug text-white/50 sm:text-xs">
                    {badge.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="animate-fade-up relative lg:pl-4" style={{ animationDelay: "200ms" }}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/10">
              <Image
                src="/hero-hvac.jpg"
                alt="HVAC technician servicing an air conditioning unit"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                <div className="inline-flex items-center gap-2 rounded-lg bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur-sm">
                  <span className="flex h-2 w-2 rounded-full bg-brand-red" />
                  <p className="text-sm font-semibold text-navy">
                    Professional installation & repair
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 hidden rounded-xl border border-gold/30 bg-navy-dark px-5 py-4 shadow-xl sm:block">
              <p className="text-2xl font-extrabold text-gold">100%</p>
              <p className="mt-0.5 text-xs font-medium uppercase tracking-wider text-white/60">
                Customer Focused
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="h-1 bg-gradient-to-r from-brand-red via-gold to-brand-red" />
    </section>
  );
}

import { siteConfig } from "@/lib/site";
import { AnimateIn } from "@/components/AnimateIn";
import { SectionHeading } from "@/components/SectionHeading";
import { CreditCardIcon, PhoneIcon } from "@/components/icons";

const financingPoints = [
  "Flexible monthly payment plans",
  "Quick approval process",
  "Make a new system affordable",
  "Ask when you request your free quote",
];

export function FinancingSection() {
  return (
    <section id="financing" className="bg-white py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimateIn>
          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-gradient-to-br from-gray-50 to-white shadow-sm">
            <div className="grid lg:grid-cols-5">
              <div className="relative bg-navy p-8 sm:p-10 lg:col-span-2 lg:p-12">
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gold/10 blur-2xl" />
                <div className="relative">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/20 text-gold">
                    <CreditCardIcon className="h-7 w-7" />
                  </div>
                  <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                    Financing Available
                  </h2>
                  <p className="mt-4 leading-relaxed text-white/70">
                    A new HVAC system is a significant investment. We help make it
                    manageable with financing options tailored to your budget.
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-3 lg:p-12">
                <ul className="space-y-4">
                  {financingPoints.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15">
                        <svg className="h-3.5 w-3.5 text-gold" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </span>
                      <span className="text-base font-medium text-gray-800">{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center rounded-xl bg-brand-red px-6 py-3.5 text-base font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-red-dark"
                  >
                    Ask About Financing
                  </a>
                  <a
                    href={siteConfig.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy/15 px-6 py-3.5 text-base font-bold text-navy transition-all duration-300 hover:border-navy/30 hover:bg-navy/5"
                  >
                    <PhoneIcon className="h-5 w-5" />
                    {siteConfig.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}

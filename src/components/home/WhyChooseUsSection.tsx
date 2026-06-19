import { siteConfig } from "@/lib/site";
import { AnimateIn } from "@/components/AnimateIn";
import { SectionHeading } from "@/components/SectionHeading";
import { ShieldIcon, PhoneIcon, MapPinIcon } from "@/components/icons";

const reasons = [
  {
    icon: <MapPinIcon className="h-6 w-6" />,
    title: "Local West Monroe Company",
    description:
      "We're your neighbors — not a national call center. Owner Trent built this company on serving the community he calls home.",
  },
  {
    icon: <ShieldIcon className="h-6 w-6" />,
    title: "Honest Recommendations",
    description:
      "We tell you what you actually need, not what makes us the most money. No upselling, no pressure — just straight answers.",
  },
  {
    icon: <PhoneIcon className="h-6 w-6" />,
    title: "Fast Response",
    description:
      "When your AC goes out in July or your heat fails in January, you need help now. We respond quickly when it matters most.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5a17.92 17.92 0 01-8.716-2.247m0 0A8.966 8.966 0 013 12c0-1.064.103-2.062.284-3.002" />
      </svg>
    ),
    title: "Faith-Based Service",
    description:
      "We operate with integrity and treat every customer the way we'd want to be treated — with honesty, respect, and care.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="bg-navy py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimateIn>
          <SectionHeading
            label="Why Choose Us"
            title="Trusted HVAC Service You Can Count On"
            description={`${siteConfig.name} is built on doing right by our customers — every visit, every time.`}
            light
          />
        </AnimateIn>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, i) => (
            <AnimateIn key={reason.title} delay={i * 80}>
              <div className="group h-full rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:bg-white/10">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/20 text-gold transition-transform duration-300 group-hover:scale-110">
                  {reason.icon}
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">{reason.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/65">
                  {reason.description}
                </p>
              </div>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn delay={200}>
          <div className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-7 py-4 text-base font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-red-dark"
            >
              <PhoneIcon className="h-5 w-5" />
              Call {siteConfig.phone}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-gold/40 px-7 py-4 text-base font-bold text-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold/10"
            >
              Get Your Free Quote
            </a>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}

import type { ReactNode } from "react";
import { siteConfig } from "@/lib/site";
import { AnimateIn } from "@/components/AnimateIn";
import { SectionHeading } from "@/components/SectionHeading";
import {
  SnowflakeIcon,
  FlameIcon,
  WrenchIcon,
  HomeIcon,
  BuildingIcon,
} from "@/components/icons";

interface ServiceBlockProps {
  id: string;
  icon: ReactNode;
  title: string;
  description: string;
  features: string[];
  accent: "blue" | "red" | "gold";
  reversed?: boolean;
}

function ServiceBlock({
  id,
  icon,
  title,
  description,
  features,
  accent,
  reversed,
}: ServiceBlockProps) {
  const accentStyles = {
    blue: "bg-navy/5 text-navy border-navy/10",
    red: "bg-brand-red/5 text-brand-red border-brand-red/10",
    gold: "bg-gold/10 text-gold border-gold/20",
  };

  const iconBg = {
    blue: "bg-navy text-white",
    red: "bg-brand-red text-white",
    gold: "bg-gold text-navy-dark",
  };

  return (
    <div
      id={id}
      className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${reversed ? "lg:[direction:rtl]" : ""}`}
    >
      <div className={reversed ? "lg:[direction:ltr]" : ""}>
        <div
          className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${iconBg[accent]} shadow-lg`}
        >
          {icon}
        </div>
        <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">{title}</h2>
        <p className="mt-5 text-base leading-relaxed text-gray-600 sm:text-lg">{description}</p>
        <ul className="mt-6 space-y-3">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <svg
                className="mt-0.5 h-5 w-5 shrink-0 text-gold"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-gray-800">{feature}</span>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="mt-8 inline-flex items-center gap-2 font-semibold text-brand-red transition-colors hover:text-brand-red-dark"
        >
          Request a free quote
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </a>
      </div>

      <div
        className={`rounded-2xl border p-8 sm:p-10 ${accentStyles[accent]} ${reversed ? "lg:[direction:ltr]" : ""}`}
      >
        <div className="space-y-4">
          {features.map((feature, i) => (
            <div
              key={feature}
              className="flex items-center gap-4 rounded-xl bg-white/80 p-4 shadow-sm transition-shadow hover:shadow-md"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy/10 text-sm font-bold text-navy">
                {i + 1}
              </span>
              <span className="font-medium text-navy-dark">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="bg-white py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimateIn>
          <SectionHeading
            label="Our Services"
            title="Complete HVAC Solutions"
            description="From emergency repairs to full system replacements, Cardin's keeps your home or business comfortable year-round."
          />
        </AnimateIn>

        <div className="mt-20 space-y-24 sm:space-y-32">
          <AnimateIn>
            <ServiceBlock
            id="ac-repair"
            icon={<SnowflakeIcon className="h-7 w-7" />}
            title="AC Repair & Replacement"
            description="Louisiana summers don't wait — and neither do we. When your air conditioner stops keeping up, our team diagnoses the problem honestly and gets your cooling back on track fast."
            features={[
              "Same-day and emergency AC repair",
              "Full system replacement and installation",
              "Energy-efficient unit recommendations",
              "Refrigerant leak detection and repair",
            ]}
            accent="blue"
          />
          </AnimateIn>

          <AnimateIn delay={80}>
          <ServiceBlock
            id="heating"
            icon={<FlameIcon className="h-7 w-7" />}
            title="Heating Repair & Replacement"
            description="When cold weather hits Northeast Louisiana, you need a heating system you can count on. We repair furnaces, heat pumps, and heating systems to keep your family warm and safe."
            features={[
              "Furnace and heat pump repair",
              "Heating system replacement",
              "Safety inspections and system checks",
              "Thermostat upgrades and calibration",
            ]}
            accent="red"
            reversed
          />
          </AnimateIn>

          <AnimateIn delay={80}>
          <ServiceBlock
            id="maintenance"
            icon={<WrenchIcon className="h-7 w-7" />}
            title="Preventative Maintenance"
            description="Regular maintenance is the best way to avoid costly breakdowns. Our seasonal tune-ups keep your HVAC running efficiently and extend the life of your equipment."
            features={[
              "Seasonal AC and heating tune-ups",
              "Filter changes and coil cleaning",
              "Performance and efficiency checks",
              "Early problem detection before failures",
            ]}
            accent="gold"
          />
          </AnimateIn>
        </div>

        <AnimateIn delay={100}>
        <div
          id="residential-commercial"
          className="mt-24 grid gap-6 sm:grid-cols-2 lg:mt-32"
        >
          <div className="group rounded-2xl border border-gray-100 bg-gray-50 p-8 transition-all hover:border-navy/20 hover:shadow-lg">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white transition-transform group-hover:scale-110">
              <HomeIcon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-xl font-bold text-navy">Residential HVAC</h3>
            <p className="mt-3 leading-relaxed text-gray-600">
              Your home deserves honest, dependable HVAC service. We treat every
              house like our own — with respect, clear communication, and work
              done right the first time.
            </p>
          </div>

          <div className="group rounded-2xl border border-gray-100 bg-gray-50 p-8 transition-all hover:border-brand-red/20 hover:shadow-lg">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-red text-white transition-transform group-hover:scale-110">
              <BuildingIcon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-xl font-bold text-navy">Commercial HVAC</h3>
            <p className="mt-3 leading-relaxed text-gray-600">
              Keep your business running smoothly with reliable commercial HVAC
              service. We work with offices, retail spaces, shops, and commercial
              properties across {siteConfig.serviceArea}.
            </p>
          </div>
        </div>
        </AnimateIn>
      </div>
    </section>
  );
}

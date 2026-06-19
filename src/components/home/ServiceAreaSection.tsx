import { siteConfig, serviceAreas } from "@/lib/site";
import { AnimateIn } from "@/components/AnimateIn";
import { SectionHeading } from "@/components/SectionHeading";
import { MapPinIcon, PhoneIcon } from "@/components/icons";

export function ServiceAreaSection() {
  return (
    <section id="service-areas" className="bg-white py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
          <AnimateIn>
            <SectionHeading
              label="Service Area"
              title="Proudly Serving Northeast Louisiana"
              description={`Based in ${siteConfig.location}, Cardin's Heating & Cooling provides HVAC installation, repair, and maintenance throughout ${siteConfig.serviceArea}. Wherever you are in the region, we're ready to help.`}
              align="left"
            />

            <div className="mt-8 space-y-4">
              <div className="inline-flex items-center gap-3 rounded-xl border border-navy/10 bg-gray-50 px-5 py-4">
                <MapPinIcon className="h-6 w-6 shrink-0 text-brand-red" />
                <div>
                  <p className="font-bold text-navy">{siteConfig.location}</p>
                  <p className="text-sm text-gray-600">Headquarters & service hub</p>
                </div>
              </div>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-2 text-base font-bold text-brand-red transition-colors hover:text-brand-red-dark"
              >
                <PhoneIcon className="h-5 w-5" />
                Call to confirm service in your area
              </a>
            </div>
          </AnimateIn>

          <AnimateIn delay={120}>
            <div className="rounded-2xl border border-gray-100 bg-gray-50 p-7 sm:p-9">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-navy">
                Cities We Serve
              </h3>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {serviceAreas.map((city) => (
                  <div
                    key={city}
                    className="flex items-center gap-2.5 rounded-xl border border-white bg-white px-4 py-3 text-sm font-semibold text-gray-800 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/30 hover:shadow-md"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full bg-gold" />
                    {city}
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm leading-relaxed text-gray-500">
                Don&apos;t see your town listed? We may still serve your area — give
                us a call at{" "}
                <a href={siteConfig.phoneHref} className="font-semibold text-navy hover:text-brand-red">
                  {siteConfig.phone}
                </a>
                .
              </p>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}

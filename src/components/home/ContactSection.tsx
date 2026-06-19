import { siteConfig } from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";
import { AnimateIn } from "@/components/AnimateIn";
import { PhoneIcon, MapPinIcon } from "@/components/icons";

export function ContactSection() {
  return (
    <section id="contact" className="bg-navy py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <AnimateIn>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold sm:text-sm">
                Get In Touch
              </p>
              <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                Request Your Free Quote
              </h2>
              <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
                Ready for honest HVAC service? Fill out the form and we&apos;ll get
                back to you promptly — or call us directly for faster service.
              </p>

              <div className="mt-10 space-y-4">
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/30 hover:bg-white/10"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-red text-white">
                    <PhoneIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60">Call us anytime</p>
                    <p className="text-lg font-bold text-white">{siteConfig.phone}</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold/20 text-gold">
                    <MapPinIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60">Location</p>
                    <p className="text-lg font-bold text-white">{siteConfig.location}</p>
                    <p className="text-sm text-white/60">
                      Serving {siteConfig.serviceArea}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </AnimateIn>

          <AnimateIn delay={120}>
            <ContactForm />
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}

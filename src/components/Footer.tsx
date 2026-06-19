import { siteConfig, navLinks } from "@/lib/site";
import { PhoneIcon, MapPinIcon } from "@/components/icons";

export function Footer() {
  return (
    <footer className="bg-navy-dark text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt={siteConfig.name}
                className="h-14 w-14 rounded-full object-cover ring-2 ring-gold/30"
              />
              <div>
                <p className="font-bold text-white">Cardin&apos;s</p>
                <p className="text-xs font-medium uppercase tracking-wider text-gold">
                  Heating & Cooling
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Locally owned HVAC company serving {siteConfig.serviceArea}. Honest
              service you can trust.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold">
              Contact
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-gold"
                >
                  <PhoneIcon className="h-4 w-4 shrink-0" />
                  {siteConfig.phone}
                </a>
              </li>
              <li className="inline-flex items-start gap-2 text-sm text-white/70">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {siteConfig.location}
                  <br />
                  Serving {siteConfig.serviceArea}
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold">
              Follow Us
            </h3>
            <a
              href="#"
              className="mt-4 inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
              aria-label="Cardin's Heating & Cooling on Facebook"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Facebook
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/50">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

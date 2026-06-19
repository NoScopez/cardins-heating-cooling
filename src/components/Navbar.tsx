import Link from "next/link";
import { siteConfig, navLinks } from "@/lib/site";
import { PhoneIcon } from "@/components/icons";
import { NavbarClient } from "./NavbarClient";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/95 backdrop-blur-md relative">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="group flex shrink-0 items-center gap-3">
          <img
            src="/logo.png"
            alt={siteConfig.name}
            className="h-11 w-11 rounded-full object-cover shadow-md ring-2 ring-gold/30 transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12"
          />
          <div className="hidden min-w-0 sm:block">
            <p className="truncate text-sm font-extrabold leading-tight text-white sm:text-base">
              Cardin&apos;s
            </p>
            <p className="truncate text-[10px] font-semibold uppercase tracking-[0.15em] text-gold sm:text-xs">
              Heating & Cooling
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/80 transition-colors hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={siteConfig.phoneHref}
            className="hidden items-center gap-2 rounded-lg bg-brand-red px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-red/25 transition-all hover:bg-brand-red-dark hover:shadow-brand-red/40 sm:inline-flex"
          >
            <PhoneIcon className="h-4 w-4" />
            {siteConfig.phone}
          </a>
          <a
            href="#contact"
            className="hidden rounded-lg border border-gold/40 bg-gold/10 px-4 py-2.5 text-sm font-semibold text-gold transition-all hover:bg-gold/20 lg:inline-flex"
          >
            Free Quote
          </a>
          <NavbarClient />
        </div>
      </div>
    </header>
  );
}

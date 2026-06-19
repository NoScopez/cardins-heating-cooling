"use client";

import { siteConfig } from "@/lib/site";
import { PhoneIcon } from "@/components/icons";

export function MobileCallBar() {
  return (
    <a
      href={siteConfig.phoneHref}
      aria-label={`Call ${siteConfig.phone}`}
      className="call-fab group fixed bottom-5 right-5 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-brand-red text-white shadow-lg shadow-brand-red/40 transition-all duration-300 hover:scale-105 hover:bg-brand-red-dark hover:shadow-xl hover:shadow-brand-red/50 active:scale-95 sm:hidden"
    >
      <span className="call-fab-ring absolute inset-0 rounded-full bg-brand-red" aria-hidden="true" />
      <PhoneIcon className="relative h-7 w-7" />
      <span className="sr-only">Call Now — {siteConfig.phone}</span>
    </a>
  );
}

import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ['de', 'en', 'pfl'],

  // Used when no locale matches
  defaultLocale: 'de',

  // The locale prefix for the default locale
  localePrefix: 'as-needed',

  // Resolve the locale from the URL only to avoid redirect churn on the default locale.
  localeDetection: false,

  // hreflang comes from page metadata only. The middleware's Link header used
  // the code "pfl", which contradicted the HTML and is not valid for Google.
  alternateLinks: false,
});

// Lightweight wrappers around Next.js' navigation APIs
// that will consider the routing configuration
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);

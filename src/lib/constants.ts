import type { Section } from "./types";

// Section ids + nav labels only. Don't import the section components here:
// the navbar uses this file, and importing them would defeat lazy loading.
export const Sections: Section[] = [
  { id: "hero",         label: "Home",         topBar: false },
  { id: "trust",        label: "Trust",        topBar: false },
  { id: "services",     label: "Services",     topBar: true  },
  { id: "portfolio",    label: "Our Work",     topBar: true  },
  { id: "pricing",      label: "Pricing",      topBar: true  },
  { id: "about",        label: "About Us",     topBar: true  },
  { id: "process",      label: "How It Works", topBar: true  },
  { id: "stats",        label: "Stats",        topBar: false },
  { id: "testimonials", label: "Testimonials", topBar: true  },
  { id: "faq",          label: "FAQ",          topBar: true  },
  { id: "contact",      label: "Contact",      topBar: true  },
  { id: "footer",       label: "Footer",       topBar: false },
];

export const siteConfig = {
  name: "Blaze & Bun",
  tagline: "Smash burgers & fries",
  cuisine: "Smash burgers & fries",
  vibe: ["Retro diner (warm, nostalgic, hand-painted)", "Premium fast-casual (editorial, clean, monochrome)"],
  serviceModel: {
    dineIn: true,
    takeaway: true,
    delivery: true,
  },
  location: {
    city: "Lagos",
    country: "Nigeria",
  },
} as const;

export type SiteConfig = typeof siteConfig;

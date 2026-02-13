export const locales = ["en", "es", "fr", "de"] as const;
export type Locale = (typeof locales)[number];

export const versions = ["v1", "v2", "v3"] as const;
export type DocVersion = (typeof versions)[number];

export const defaultLocale: Locale = "en";

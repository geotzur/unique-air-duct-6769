import imagesData from '../../images.json';

export interface ImageManifest {
  hero?: string | null;
  hero_portrait?: string | null;
  about?: string | null;
  cta_bg?: string | null;
  services?: Record<string, string | null>;
  areas?: Record<string, string | null>;
  before_after?: Record<string, { before: string; after: string }>;
  reuse_map?: Record<string, string>;
  icons?: Record<string, string>;
  utility_icons?: Record<string, string>;
}

const manifest: ImageManifest = imagesData as ImageManifest;

export function getManifest(): ImageManifest {
  return manifest;
}

export function getServiceImage(slug: string): string | null {
  return manifest.services?.[slug] ?? (manifest.reuse_map as Record<string, string> | undefined)?.[`service:${slug}`] ?? null;
}

export function getAreaImage(slug: string): string | null {
  return manifest.areas?.[slug] ?? (manifest.reuse_map as Record<string, string> | undefined)?.[`area:${slug}`] ?? null;
}

export function getHeroImage(): string | null {
  return manifest.hero ?? null;
}

export function getAboutImage(): string | null {
  return manifest.about ?? null;
}

export function getCtaImage(): string | null {
  return manifest.cta_bg ?? null;
}

export function getServiceIcon(slug: string): string | null {
  return manifest.icons?.[slug] ?? null;
}

export function getUtilityIcon(key: string): string | null {
  return manifest.utility_icons?.[key] ?? null;
}

export function getBeforeAfter(slug: string): { before: string; after: string } | null {
  return manifest.before_after?.[slug] ?? null;
}

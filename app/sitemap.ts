import type { MetadataRoute } from 'next';
import { SITE } from './site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/contact-us', '/privacy-policy', '/terms-of-service'].map(path => ({ url: SITE + path }));
}

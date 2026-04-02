import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://thehome.guide', lastModified: new Date(), changeFrequency: 'monthly', priority: 1.0 },
    { url: 'https://thehome.guide/about', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://thehome.guide/contact', lastModified: new Date(), changeFrequency: 'yearly', priority: 0.5 },
    { url: 'https://thehome.guide/newsletter', lastModified: new Date(), changeFrequency: 'yearly', priority: 0.5 },
    { url: 'https://thehome.guide/privacy', lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
    { url: 'https://thehome.guide/terms', lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
  ]
}

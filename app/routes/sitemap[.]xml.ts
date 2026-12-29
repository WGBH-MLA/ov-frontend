import { getCollections, getExhibits } from '~/utils/fetch'

const SITE_URL = 'https://openvault.wgbh.org'

type Entry = {
  loc: string
  priority: number
  changefreq: string
  lastmod?: string
}

const staticPaths = [
  '/',
  '/about',
  '/collections',
  '/collections/masterpiece',
  '/collections/masterpiece-funders',
  '/contact-us',
  '/credits',
  '/credits/march-on-washington',
  '/credits/new-television-workshop',
  '/credits/openvault',
  '/credits/research',
  '/credits/rock-and-roll',
  '/credits/say-brother',
  '/credits/ten-oclock-news',
  '/credits/the-advocates',
  '/credits/vietnam',
  '/credits/war-and-peace-in-the-nuclear-age',
  '/exhibits',
  '/faq',
  '/privacy-policy',
  '/search',
  '/series',
  '/terms',
  '/visit-us',
]

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

async function pageEntries(
  prefix: string,
  fetchPages: () => Promise<Response>
): Promise<Entry[]> {
  try {
    const body = await fetchPages().then(res => res.json())
    return (body.items ?? []).map((page: any) => ({
      loc: `${prefix}/${page.meta.slug}`,
      priority: 0.8,
      changefreq: 'monthly',
      lastmod: page.meta.last_published_at,
    }))
  } catch (err) {
    console.log(`sitemap: error fetching ${prefix}`, err)
    return []
  }
}

export const loader = async () => {
  const [exhibits, collections] = await Promise.all([
    pageEntries('/exhibits', getExhibits),
    pageEntries('/collections', getCollections),
  ])

  const entries: Entry[] = [
    ...staticPaths.map(loc => ({
      loc,
      priority: 0.5,
      changefreq: 'yearly',
    })),
    ...exhibits,
    ...collections,
  ]

  const urls = entries
    .map(
      ({ loc, priority, changefreq, lastmod }) =>
        '  <url>\n' +
        `    <loc>${escapeXml(SITE_URL + loc)}</loc>\n` +
        (lastmod ? `    <lastmod>${escapeXml(lastmod)}</lastmod>\n` : '') +
        `    <changefreq>${changefreq}</changefreq>\n` +
        `    <priority>${priority}</priority>\n` +
        '  </url>'
    )
    .join('\n')

  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls +
    '\n</urlset>\n'

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}

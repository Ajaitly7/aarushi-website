// Fetches the Substack RSS feed on the server so the homepage can show new posts
// without browser cross-origin limits. The CDN keeps each copy for 10 minutes.
export const dynamic = 'force-dynamic'

const FEED = 'https://aarushijaitly.substack.com/feed'

export async function GET() {
  try {
    const res = await fetch(FEED, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; aarushijaitly.com feed sync)',
        Accept: 'application/rss+xml, application/xml, text/xml',
      },
      cache: 'no-store',
    })
    if (!res.ok) throw new Error('Substack returned ' + res.status)
    const xml = await res.text()
    return new Response(xml, {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=3600',
      },
    })
  } catch (e) {
    return new Response('Feed unavailable', { status: 502, headers: { 'Cache-Control': 'no-store' } })
  }
}

// The business's live Google rating, from the Places API. Needs GOOGLE_PLACES_API_KEY in .env;
// without it the site simply shows no rating. Answers are held for an hour, so visitors do not each
// cost an API call.
const SEARCH_URL = 'https://places.googleapis.com/v1/places:searchText'
const WEBSITE = 'aadhiraiinnovations.com'
const HOLD_MS = 60 * 60 * 1000

let held = { at: 0, value: null }

export async function getGoogleRating() {
  const key = process.env.GOOGLE_PLACES_API_KEY
  if (!key) return null
  if (Date.now() - held.at < HOLD_MS) return held.value

  // A failure is held too, so an API problem is retried hourly and not on every page view.
  held = { at: Date.now(), value: null }
  const res = await fetch(SEARCH_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': key,
      'X-Goog-FieldMask': 'places.rating,places.userRatingCount,places.googleMapsUri,places.websiteUri',
    },
    body: JSON.stringify({ textQuery: process.env.GOOGLE_PLACE_QUERY || 'Aadhirai Innovations Palacherikkadu' }),
    signal: AbortSignal.timeout(5000),
  })
  if (!res.ok) throw new Error(`Places API ${res.status}: ${await res.text()}`)

  // Only our own listing, recognised by its website, never a similarly named business.
  const place = (await res.json()).places?.find((p) => p.websiteUri?.includes(WEBSITE))
  if (place?.rating) held.value = { rating: place.rating, count: place.userRatingCount, url: place.googleMapsUri }
  return held.value
}

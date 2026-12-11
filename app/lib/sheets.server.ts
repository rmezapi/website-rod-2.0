/**
 * Reads the site's content from Google Sheets "published to the web" as CSV.
 * `.server.ts` keeps this out of the browser bundle: it only runs in loaders,
 * on Netlify's server function (or the Vite dev server locally).
 */

/** The computer-science page's projects/experience sheet (has a header row). */
export const PROJECTS_SHEET_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vRkSlUj3CIi9ZG-QfchNtvCqUpENkVn-iz90gFZ-HJAXdi6eHwqZuh41mLvVX72cdVb6X-PKycYVO1e/pub?gid=0&single=true&output=csv";

/**
 * Lets browsers reuse a page's data for 5 minutes and Netlify's CDN serve it
 * for 10, refreshing in the background after that. An edit to a sheet shows
 * up on the live site within about 10 minutes.
 */
export const SHEET_CACHE_HEADERS = {
  "Cache-Control": "public, max-age=300",
  "Netlify-CDN-Cache-Control": "public, durable, s-maxage=600, stale-while-revalidate=86400",
};

export async function fetchSheetCsv(url: string): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Google Sheets returned ${response.status} for ${url}`);
  }
  return response.text();
}

/** A gallery sheet is one image URL per row, with no header. */
export async function fetchImageList(url: string): Promise<string[]> {
  const csv = await fetchSheetCsv(url);
  return csv
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

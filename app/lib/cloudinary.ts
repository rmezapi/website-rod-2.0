/**
 * The photos are stored full size on Cloudinary (often several MB each).
 * Cloudinary resizes on the fly when a transformation is put in the URL after
 * `/image/upload/`, so pages ask for only the size they show:
 * f_auto picks WebP/AVIF when the browser supports it, q_auto picks the quality,
 * and c_limit,w_<n> shrinks to at most n pixels wide (never enlarges).
 * URLs from anywhere else are returned unchanged.
 */
export function cloudinary(url: string, width: number): string {
  return url.replace(
    /(res\.cloudinary\.com\/[^/]+\/image\/upload\/)/,
    `$1f_auto,q_auto,c_limit,w_${width}/`,
  );
}

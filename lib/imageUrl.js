/**
 * Public / absolute URLs should render with a native <img> so any CDN works
 * without listing hosts in next.config. Local paths use next/image.
 */
export function isAbsoluteImageUrl(src) {
  if (typeof src !== "string") return false;
  const s = src.trim();
  return (
    /^https?:\/\//i.test(s) || s.startsWith("data:") || s.startsWith("blob:")
  );
}

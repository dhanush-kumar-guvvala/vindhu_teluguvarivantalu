import Image from "next/image";
import { isAbsoluteImageUrl } from "@/lib/imageUrl";

/**
 * Uses next/image for local assets (/…); uses <img> for public http(s), data, or blob URLs
 * so menu.json can point to any CDN without next.config changes.
 */
export default function AppImage({
  src,
  alt = "",
  fill,
  width,
  height,
  className = "",
  sizes,
  priority,
  ...rest
}) {
  const useNative = isAbsoluteImageUrl(src);

  if (useNative) {
    if (fill) {
      return (
        // Native img for arbitrary remote URLs (not restricted by next/image hostname allowlist)
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          className={`absolute inset-0 h-full w-full object-cover ${className}`}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          {...rest}
        />
      );
    }
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        {...rest}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      sizes={sizes}
      priority={priority}
      {...(fill ? { fill: true } : { width, height })}
      {...rest}
    />
  );
}

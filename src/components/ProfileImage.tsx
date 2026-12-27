import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { useState } from "react";

type ProfileImageProps = Omit<
  ComponentPropsWithoutRef<"img">,
  "alt" | "src"
> & {
  src: string;
  alt: string;
  fallback?: ReactNode;
};

// A server-rendered image may already have failed by the time React attaches its handlers.
export default function ProfileImage({
  src,
  alt,
  fallback,
  ...props
}: ProfileImageProps) {
  const [unavailable, setUnavailable] = useState<string>();
  if (src === "" || src === unavailable) return fallback ?? alt;
  return (
    <img
      {...props}
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => {
        setUnavailable(src);
      }}
      ref={(image) => {
        if (image?.complete === true && image.naturalWidth === 0)
          setUnavailable(src);
      }}
    />
  );
}

"use client";

import type { ImgHTMLAttributes } from "react";

const DEFAULT_IMAGE = "/dataview.png";

type ImageWithFallbackProps = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "alt" | "onError" | "src"
> & {
  alt: string;
  fallbackSrc?: string;
  src?: string;
};

export default function ImageWithFallback({
  alt,
  fallbackSrc = DEFAULT_IMAGE,
  src,
  ...props
}: ImageWithFallbackProps) {
  const imageSrc = src || fallbackSrc;

  return (
    <img
      {...props}
      src={imageSrc}
      alt={alt}
      onError={(event) => {
        if (event.currentTarget.getAttribute("src") !== fallbackSrc) {
          event.currentTarget.src = fallbackSrc;
        }
      }}
    />
  );
}

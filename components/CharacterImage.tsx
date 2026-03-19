"use client";

import Image from "next/image";
import { useState } from "react";

interface CharacterImageProps {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
}

export default function CharacterImage({
  src,
  alt,
  priority = false,
  sizes = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw",
}: CharacterImageProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  function handleError() {
    if (!failed) {
      setFailed(true);
      setImgSrc("/portal-placeholder.svg");
    }
  }

  return (
    <Image
      src={imgSrc}
      alt={alt}
      fill
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      priority={priority}
      className="object-cover transition-transform duration-300 group-hover:scale-110"
      onError={handleError}
      unoptimized={failed} // skip Next.js optimization for the local SVG fallback
    />
  );
}

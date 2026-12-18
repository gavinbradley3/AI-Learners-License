import { art, type ArtKey } from "../ui/art";
import styles from "./ArtImage.module.css";

export interface ArtImageProps {
  name: ArtKey;
  /** Decorative when nearby text already says what the image shows. */
  decorative?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

export function ArtImage({ name, decorative, priority, sizes = "(min-width: 760px) 30rem, 100vw", className }: ArtImageProps) {
  const a = art(name);
  return (
    <figure className={[styles.frame, className].filter(Boolean).join(" ")}>
      <img
        src={a.src}
        srcSet={a.srcSet}
        sizes={sizes}
        width={a.width}
        height={a.height}
        alt={decorative ? "" : a.alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        {...(priority ? { fetchpriority: "high" } : {})}
      />
    </figure>
  );
}

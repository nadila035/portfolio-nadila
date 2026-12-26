import { useState } from 'react';

type Props = {
  src: string;
  alt: string;
  fallback: string;
  className?: string;
  width?: number;
  height?: number;
};

/** Gambar yang gagal dimuat diganti lembar kertas berisi teks, bukan ikon rusak. */
export default function SafeImage({ src, alt, fallback, className = '', width, height }: Props) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) return <span className={`paper-fallback ${className}`}>{fallback}</span>;
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

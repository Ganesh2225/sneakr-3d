type FallbackImageProps = {
  src: string
  alt: string
  className?: string
}

export function FallbackImage({ src, alt, className }: FallbackImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      className={className ?? 'h-full w-full object-contain'}
      loading="lazy"
      decoding="async"
    />
  )
}

import { images, type ImageKey } from "@/lib/images";

type ResponsiveImageProps = {
  name: ImageKey;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

export function ResponsiveImage({ name, alt, sizes, className, priority = false }: ResponsiveImageProps) {
  const image = images[name] as {
    src: string;
    srcSet?: string;
    width: number;
    height: number;
  };

  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding={priority ? "sync" : "async"}
    />
  );
}

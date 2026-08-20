import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

type LazyImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  eager?: boolean;
};

export function LazyImage({ eager = false, src, className, alt, ...rest }: LazyImageProps) {
  const ref = useRef<HTMLImageElement | null>(null);
  const [ready, setReady] = useState(eager);

  useEffect(() => {
    if (eager) return;
    const node = ref.current;
    if (!node) return;
    if (!("IntersectionObserver" in window)) {
      setReady(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [eager]);

  return (
    <img
      ref={ref}
      src={ready ? src : undefined}
      alt={alt ?? ""}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={className}
      {...rest}
    />
  );
}

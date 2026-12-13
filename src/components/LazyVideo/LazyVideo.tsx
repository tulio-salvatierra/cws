import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import type { VideoHTMLAttributes } from "react";

type LazyVideoProps = Omit<VideoHTMLAttributes<HTMLVideoElement>, "src"> & {
  src: string;
  /** How far outside the viewport to start loading. */
  rootMargin?: string;
};

/**
 * A muted background video that only downloads once it is near the screen.
 * Below-the-fold videos with preload="auto" were pulling ~10 MB on the first
 * homepage visit and holding the window `load` event (and the intro loader).
 */
const LazyVideo = forwardRef<HTMLVideoElement, LazyVideoProps>(function LazyVideo(
  { src, rootMargin = "300px", preload, ...props },
  ref,
) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  useImperativeHandle(ref, () => videoRef.current as HTMLVideoElement);

  useEffect(() => {
    const element = videoRef.current;
    if (!element || near) return;
    if (typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [near, rootMargin]);

  return (
    <video
      ref={videoRef}
      src={near ? src : undefined}
      preload={near ? preload : "none"}
      {...props}
    />
  );
});

export default LazyVideo;

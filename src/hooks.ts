import { useEffect, useRef, useState, type RefObject } from 'react';

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export function useReducedMotion() {
  const query = '(prefers-reduced-motion: reduce)';
  const [reduced, setReduced] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setReduced(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return reduced;
}

/** Memanggil onProgress dengan 0..1 selama elemen melewati layar. */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  onProgress: (progress: number, element: HTMLElement) => void,
) {
  const callback = useRef(onProgress);
  callback.current = onProgress;
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const element = ref.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      callback.current(clamp((innerHeight - rect.top) / (innerHeight + rect.height)), element);
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    };
  }, [ref]);
}

/** true sejak elemen pertama kali terlihat. */
export function useSeen(ref: RefObject<HTMLElement | null>, threshold = 0.3) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, threshold]);
  return seen;
}

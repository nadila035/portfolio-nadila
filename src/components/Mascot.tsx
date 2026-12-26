import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks';

const EYES = [{ x: 158, y: 150 }, { x: 222, y: 150 }];

/** Maskot lampu rajut. Pupil mengikuti kursor atau ketukan terakhir. */
export default function Mascot() {
  const svg = useRef<SVGSVGElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const element = svg.current;
    if (!element || reduced) return;
    const pupils = Array.from(element.querySelectorAll<SVGGElement>('.pupil'));
    const target = { x: 0, y: 4 };
    const now = { x: 0, y: 4 };
    let frame = 0;
    let onScreen = false;
    let lastMove = 0;

    const look = (event: PointerEvent) => {
      const box = element.getBoundingClientRect();
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height * 0.4);
      const distance = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, distance / 160) * 11;
      target.x = (dx / distance) * reach;
      target.y = (dy / distance) * reach;
      lastMove = performance.now();
    };
    const tick = (time: number) => {
      if (time - lastMove > 4000) {
        target.x = Math.sin(time / 1100) * 9;
        target.y = Math.cos(time / 1700) * 5;
      }
      now.x += (target.x - now.x) * 0.14;
      now.y += (target.y - now.y) * 0.14;
      pupils.forEach((pupil) => pupil.setAttribute('transform', `translate(${now.x.toFixed(2)} ${now.y.toFixed(2)})`));
      frame = onScreen ? requestAnimationFrame(tick) : 0;
    };
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen && !frame) frame = requestAnimationFrame(tick);
    });
    observer.observe(element);
    window.addEventListener('pointermove', look, { passive: true });
    window.addEventListener('pointerdown', look, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('pointermove', look);
      window.removeEventListener('pointerdown', look);
    };
  }, [reduced]);

  return (
    <svg ref={svg} className="mascot" viewBox="0 0 380 400" aria-hidden="true">
      <defs>
        <radialGradient id="wool" cx="40%" cy="28%" r="80%">
          <stop offset="0" stopColor="#FFE79A" />
          <stop offset=".6" stopColor="#FFD54A" />
          <stop offset="1" stopColor="#E3A91F" />
        </radialGradient>
        <pattern id="knit" width="12" height="11" patternUnits="userSpaceOnUse">
          <path d="M1 1l5 6 5-6" fill="none" stroke="#A8740A" strokeOpacity=".3" strokeWidth="2.4" strokeLinecap="round" />
        </pattern>
        <path id="bulb" d="M190 26c86 0 146 60 146 138 0 58-30 92-52 124-14 20-18 44-20 76v46H116v-46c-2-32-6-56-20-76-22-32-52-66-52-124C44 86 104 26 190 26Z" />
      </defs>
      <use href="#bulb" fill="url(#wool)" stroke="#D99E17" strokeWidth="3" strokeDasharray="3 5" strokeLinecap="round" />
      <use href="#bulb" fill="url(#knit)" />
      <path d="M190 28c-4-14 4-20 14-24" fill="none" stroke="#D99E17" strokeWidth="7" strokeLinecap="round" />
      <g className="eyes">
        {EYES.map((eye) => (
          <g key={eye.x} transform={`translate(${eye.x} ${eye.y})`}>
            <circle r="29" fill="#fff" />
            <g className="pupil">
              <circle r="15" fill="#14161B" />
              <circle cx="-5" cy="-6" r="5" fill="#fff" />
            </g>
          </g>
        ))}
      </g>
      <path className="smile" d="M170 198q20 18 40 0" fill="none" stroke="#14161B" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="112" cy="194" rx="17" ry="10" fill="#F08A6B" opacity=".6" />
      <ellipse cx="268" cy="194" rx="17" ry="10" fill="#F08A6B" opacity=".6" />
      <g>
        <rect x="120" y="246" width="140" height="106" rx="14" fill="#fff" stroke="#C9C2E8" strokeWidth="3" />
        <rect x="140" y="304" width="22" height="34" rx="5" fill="#2350D0" />
        <rect x="170" y="284" width="22" height="54" rx="5" fill="#0B7285" />
        <rect x="200" y="294" width="22" height="44" rx="5" fill="#C2412D" />
        <rect x="230" y="264" width="16" height="74" rx="5" fill="#6D3FC0" />
      </g>
      <path d="M78 262q14 58 56 48M302 262q-14 58-56 48" fill="none" stroke="#EDB82E" strokeWidth="27" strokeLinecap="round" />
      <path d="M78 262q14 58 56 48M302 262q-14 58-56 48" fill="none" stroke="#A8740A" strokeOpacity=".28" strokeWidth="3" strokeDasharray="4 8" strokeLinecap="round" />
    </svg>
  );
}

import { useCallback, useEffect, useRef, useState } from 'react';
import { content, visibleProjects } from '../content';
import { clamp, useReducedMotion } from '../hooks';

const roles = content.hero;
const SLOTS = ['center', 'right', 'back', 'left'];

export default function Hero() {
  const reduced = useReducedMotion();
  const stage = useRef<HTMLElement>(null);
  const touchX = useRef(0);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [paused, setPaused] = useState(false);
  const [missing, setMissing] = useState<Record<number, boolean>>({});
  const [photoMissing, setPhotoMissing] = useState(false);
  const role = roles[active];

  const go = useCallback((step: number) => {
    setActive((current) => (current + step + roles.length) % roles.length);
  }, []);
  const choose = (step: number) => {
    setPlaying(false);
    go(step);
  };

  useEffect(() => {
    if (reduced || !playing || paused) return;
    const timer = window.setInterval(() => {
      if (!document.hidden && scrollY < innerHeight * 0.6) go(1);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [reduced, playing, paused, go]);

  // Karakter condong ke arah kursor, hanya untuk perangkat dengan mouse.
  useEffect(() => {
    const element = stage.current;
    if (!element || reduced || !window.matchMedia('(hover: hover)').matches) return;
    let frame = 0;
    const move = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        element.style.setProperty('--lean-x', `${clamp(event.clientX / innerWidth - 0.5, -0.5, 0.5) * 28}px`);
        element.style.setProperty('--lean-y', `${clamp(event.clientY / innerHeight - 0.5, -0.5, 0.5) * 12}px`);
      });
    };
    element.addEventListener('pointermove', move);
    return () => {
      cancelAnimationFrame(frame);
      element.removeEventListener('pointermove', move);
    };
  }, [reduced]);

  return (
    <section
      id="beranda"
      ref={stage}
      className="hero"
      style={{ backgroundColor: role.color }}
      aria-label="Perkenalan"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') choose(1);
        if (event.key === 'ArrowLeft') choose(-1);
      }}
      onTouchStart={(event) => (touchX.current = event.touches[0].clientX)}
      onTouchEnd={(event) => {
        const distance = event.changedTouches[0].clientX - touchX.current;
        if (Math.abs(distance) > 60) choose(distance < 0 ? 1 : -1);
      }}
    >
      <h1 className="hero-name">
        <span aria-hidden="true">{content.profile.nickname}</span>
        <span className="sr-only">{content.profile.full_name}</span>
      </h1>

      <div className="hero-stage" aria-hidden="true">
        {roles.map((item, index) =>
          missing[index] ? null : (
            <img
              key={item.cutout}
              src={item.cutout}
              alt=""
              className={`persona is-${SLOTS[(index - active + roles.length) % roles.length]}`}
              onError={() => setMissing((current) => ({ ...current, [index]: true }))}
              onClick={() => {
                setPlaying(false);
                setActive(index);
              }}
            />
          ),
        )}
        {missing[active] && !photoMissing && (
          <img
            src={content.profile.cutout}
            alt=""
            className="persona is-center is-photo"
            onError={() => setPhotoMissing(true)}
          />
        )}
        {!(missing[active] && photoMissing) && (
          <div className="selection">
            <i /><i /><i /><i />
          </div>
        )}
      </div>

      <div className="hero-note" aria-hidden="true">
        <span>{content.profile.greeting}</span>
        <svg viewBox="0 0 90 60"><path d="M84 8C62 2 26 10 10 46M10 46l-4-17M10 46l16-8" /></svg>
      </div>

      <p className="sticky sticky-campus">{content.education[0].school}</p>
      <p className="sticky sticky-city">{content.profile.city}</p>

      <div className="hero-card">
        <div key={active} className="hero-copy" aria-live={playing ? 'off' : 'polite'}>
          <p className="hero-meta">{role.meta}, peran {active + 1} dari {roles.length}</p>
          <h2>{role.title}</h2>
          <p>{role.desc}</p>
        </div>
        <div className="hero-controls">
          <button type="button" className="round" onClick={() => choose(-1)} aria-label="Peran sebelumnya">←</button>
          <button type="button" className="round" onClick={() => choose(1)} aria-label="Peran berikutnya">→</button>
          {!reduced && (
            <button type="button" className="text-button" onClick={() => setPlaying(!playing)}>
              {playing ? 'Jeda' : 'Putar'}
            </button>
          )}
        </div>
      </div>

      <div className="hero-actions">
        <a className="button" href={visibleProjects.length > 0 ? '#proyek' : '#sertifikat'}>
          {visibleProjects.length > 0 ? 'Lihat proyek' : 'Lihat sertifikat'}
        </a>
        <a className="button is-light" href="#kontak">Hubungi saya</a>
      </div>
    </section>
  );
}

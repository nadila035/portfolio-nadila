import { useRef, useState, type CSSProperties } from 'react';
import SafeImage from '../components/SafeImage';
import { content } from '../content';
import { clamp, useReducedMotion, useScrollProgress } from '../hooks';
import { landPath, project } from '../map';

const biak = project(136.08, -1.18);
const jakarta = project(106.85, -6.2);
const route = `M${biak.x} ${biak.y}C${biak.x - 160} ${biak.y - 120} ${jakarta.x + 190} ${jakarta.y - 230} ${jakarta.x} ${jakarta.y}`;
const books = content.journey;

export default function Journey() {
  const reduced = useReducedMotion();
  const map = useRef<HTMLDivElement>(null);
  const line = useRef<SVGPathElement>(null);
  const traveller = useRef<SVGCircleElement>(null);
  const [active, setActive] = useState(Math.max(0, books.length - 2));
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const book = books[active];

  useScrollProgress(map, (progress) => {
    const drawn = reduced ? 1 : clamp((progress - 0.25) / 0.35);
    const path = line.current;
    if (!path) return;
    path.style.strokeDashoffset = String(1 - drawn);
    const point = path.getPointAtLength(path.getTotalLength() * drawn);
    traveller.current?.setAttribute('cx', String(point.x));
    traveller.current?.setAttribute('cy', String(point.y));
  });

  const choose = (index: number) => {
    if (index === active) setOpen(!open);
    else {
      setActive(index);
      setOpen(false);
    }
    setPage(0);
  };

  return (
    <section id="perjalanan" className="journey">
      <div className="section journey-map" ref={map}>
        <h2 className="section-title">Dari Biak ke Jakarta</h2>
        <svg viewBox="-20 -10 1060 400" role="img" aria-label="Peta Indonesia dengan rute dari Biak ke Jakarta">
          <defs>
            <mask id="route-mask" maskUnits="userSpaceOnUse" x="-20" y="-10" width="1060" height="400">
              <path ref={line} d={route} pathLength={1} className="route-reveal" />
            </mask>
          </defs>
          <path d={landPath} className="land" />
          <path d={route} className="route" mask="url(#route-mask)" />
          <circle cx={biak.x} cy={biak.y} r="8" className="stop" />
          <circle cx={jakarta.x} cy={jakarta.y} r="8" className="stop" />
          <circle ref={traveller} r="11" className="traveller" />
          <text x={biak.x} y={biak.y - 38} textAnchor="middle">Biak</text>
          <text x={jakarta.x} y={jakarta.y + 44} textAnchor="middle">Jakarta</text>
        </svg>
      </div>

      <div className="shelf">
        <h3 aria-live="polite">{book.year}</h3>
        <p>{book.place}, {book.pages.length} catatan</p>
        <div className="shelf-row" style={{ '--active': active } as CSSProperties}>
          {books.map((item, index) => (
            <button
              type="button"
              key={item.year}
              className={`book ${index === active ? 'is-active' : ''}`}
              style={{ '--book': item.color, '--offset': index - active } as CSSProperties}
              aria-label={index === active ? `${open ? 'Tutup' : 'Buka'} buku ${item.year}` : `Pilih buku ${item.year}`}
              aria-expanded={index === active ? open : undefined}
              onClick={() => choose(index)}
            >
              <span>{item.year}</span>
              <small>{item.place}</small>
            </button>
          ))}
        </div>
        <div className="shelf-controls">
          <button type="button" className="round" disabled={active === 0} onClick={() => choose(active - 1)} aria-label="Tahun sebelumnya">←</button>
          <button type="button" className="button is-light" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? 'Tutup buku' : 'Buka buku'}
          </button>
          <button type="button" className="round" disabled={active === books.length - 1} onClick={() => choose(active + 1)} aria-label="Tahun berikutnya">→</button>
        </div>

        {open && (
          <div className="spread" style={{ '--book': book.color } as CSSProperties}>
            <div className="spread-left">
              <p className="spread-year">{book.year}</p>
              <p className="spread-caption" aria-live="polite">{book.pages[page].caption}</p>
              {book.pages.length > 1 && (
                <div className="spread-controls">
                  <button type="button" className="round" disabled={page === 0} onClick={() => setPage(page - 1)} aria-label="Halaman sebelumnya">←</button>
                  <span>{page + 1} dari {book.pages.length}</span>
                  <button type="button" className="round" disabled={page === book.pages.length - 1} onClick={() => setPage(page + 1)} aria-label="Halaman berikutnya">→</button>
                </div>
              )}
            </div>
            <div className="spread-right" key={`${book.year}-${page}`}>
              <SafeImage src={book.pages[page].image} alt={book.pages[page].caption} fallback={book.pages[page].caption} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

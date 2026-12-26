import { useState, type CSSProperties } from 'react';
import Lightbox from '../components/Lightbox';
import SafeImage from '../components/SafeImage';
import { content, type Certificate } from '../content';

const ALL = 'Semua';
const filters = [ALL, ...new Set(content.certificates.map((item) => item.category))];

export default function Certificates() {
  const [filter, setFilter] = useState(ALL);
  const [gallery, setGallery] = useState<{ items: Certificate[]; index: number } | null>(null);
  const shown = content.certificates.filter((item) => filter === ALL || item.category === filter);
  const singles = shown.filter((item) => !item.group);
  const groups = [...new Set(shown.flatMap((item) => (item.group ? [item.group] : [])))];

  return (
    <section id="sertifikat" className="section certificates grid-paper">
      <div className="certificates-head">
        <h2 className="section-title">Sertifikat</h2>
        <div className="filters" role="group" aria-label="Saring sertifikat">
          {filters.map((name) => (
            <button type="button" key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>
              {name}
            </button>
          ))}
        </div>
      </div>

      {groups.map((group) => {
        const items = shown.filter((item) => item.group === group);
        return (
          <button type="button" className="fan" key={group} onClick={() => setGallery({ items, index: 0 })}>
            <span className="fan-cards" aria-hidden="true">
              {items.map((item, index) => (
                <span key={item.image} style={{ '--i': index - (items.length - 1) / 2 } as CSSProperties}>
                  <SafeImage src={item.image} alt="" fallback={item.title} width={998} height={753} />
                </span>
              ))}
            </span>
            <span className="fan-copy">
              <strong>{items.length} modul {group}</strong>
              <span>{items[0].issuer}, {items[0].date}</span>
              <span className="link">Buka semuanya</span>
            </span>
          </button>
        );
      })}

      <ul className="wall">
        {singles.map((item, index) => (
          <li key={item.image}>
            <button type="button" onClick={() => setGallery({ items: singles, index })}>
              <SafeImage src={item.image} alt="" fallback={item.title} width={1400} height={990} />
              <strong>{item.title}</strong>
              <span>{item.issuer}, {item.date}</span>
            </button>
          </li>
        ))}
      </ul>

      {gallery && (
        <Lightbox
          items={gallery.items}
          index={gallery.index}
          onChange={(index) => setGallery({ ...gallery, index })}
          onClose={() => setGallery(null)}
        />
      )}
    </section>
  );
}

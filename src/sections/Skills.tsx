import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { content } from '../content';
import { useSeen } from '../hooks';

const SHORT: Record<string, string> = {
  Excel: 'Xl', 'Power BI': 'BI', Python: 'Py', 'Azure Databricks': 'Az', QGIS: 'Q', 'IBM Maximo': 'Mx',
  Java: 'Ja', 'C++': 'C+', PHP: 'Ph', 'HTML/CSS': '<>', SQL: 'Sq', Figma: 'Fi', Canva: 'Ca',
};
const COLORS = content.hero.map((role) => role.color);

export default function Skills() {
  const label = useRef<HTMLDivElement>(null);
  const seen = useSeen(label, 0.6);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (seen) setOpen(true);
  }, [seen]);

  return (
    <section id="keahlian" className="section skills">
      <h2 className="section-title">Regu alat saya</h2>
      <div className="squads">
        {content.skills.map((group, index) => (
          <div className="squad" key={group.role} style={{ '--squad': COLORS[index % COLORS.length] } as CSSProperties}>
            <h3>{group.role}</h3>
            <ul className="crew">
              {group.toolkit.map((tool, order) => (
                <li key={tool} style={{ '--delay': `${order * -0.35}s` } as CSSProperties}>
                  <span className="buddy" aria-hidden="true">
                    <b>{SHORT[tool] ?? tool.slice(0, 2)}</b>
                    <svg viewBox="0 0 40 26">
                      <path d="M13 0v17q0 5-7 5M27 0v17q0 5 7 5" />
                    </svg>
                  </span>
                  {tool}
                </li>
              ))}
            </ul>
            <p>{group.hard_skills.join(', ')}</p>
          </div>
        ))}
      </div>
      <div className={`peel ${open ? 'is-open' : ''}`} ref={label}>
        <button type="button" aria-expanded={open} aria-controls="soft-skills" onClick={() => setOpen(!open)}>
          <span>Cara saya bekerja</span>
          <small>{open ? 'Tutup label' : 'Buka label'}</small>
        </button>
        <ul id="soft-skills" inert={!open}>
          {content.soft_skills.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>
      </div>
    </section>
  );
}

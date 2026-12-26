import { useEffect, useRef, type CSSProperties } from 'react';
import { isPlaceholder, visible, visibleProjects } from '../content';
import { clamp, useReducedMotion } from '../hooks';

const TOP = 88;
const STEP = 44;

export default function Projects() {
  const list = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // Map menumpuk hanya kalau seluruh isinya muat di layar.
  useEffect(() => {
    const element = list.current;
    if (!element) return;
    const folders = Array.from(element.querySelectorAll<HTMLElement>('.folder'));
    let frame = 0;
    const update = () => {
      frame = 0;
      const fits = folders.every((folder, index) => folder.offsetHeight + TOP + index * STEP < innerHeight - 12);
      element.classList.toggle('is-stacked', fits);
      folders.forEach((folder, index) => {
        const next = folders[index + 1];
        const covered = fits && next && !reduced
          ? clamp(1 - (next.getBoundingClientRect().top - TOP - (index + 1) * STEP) / (folder.offsetHeight * 0.8))
          : 0;
        folder.style.setProperty('--shrink', String(1 - covered * 0.03));
      });
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    };
  }, [reduced]);

  return (
    <section id="proyek" className="section projects ruled-paper">
      <h2 className="section-title">Proyek</h2>
      <div className="folders" ref={list}>
        {visibleProjects.map((project, index) => (
          <article
            key={index}
            className={`folder ${isPlaceholder(project.title) ? 'is-draft' : ''}`}
            style={{
              '--folder': project.background,
              '--folder-ink': project.text_color,
              '--folder-mark': project.highlight,
              '--top': `${TOP + index * STEP}px`,
              '--tab': `${index * 21}%`,
            } as CSSProperties}
          >
            <p className="folder-tab">Proyek {index + 1}</p>
            <div className="folder-body">
              <div className="folder-main">
                <p className="folder-meta">
                  {[project.period, project.role].filter(visible).join(', ')}
                </p>
                <h3>{project.title}</h3>
                {visible(project.tagline) && <p className="folder-tagline">{project.tagline}</p>}
                {project.link_url && (
                  <a className="button is-light" href={project.link_url} target="_blank" rel="noreferrer">
                    {project.link_label || 'Buka proyek'}
                  </a>
                )}
              </div>
              <div className="folder-side">
                <dl>
                  {project.points.filter((point) => visible(point.text)).map((point) => (
                    <div key={point.bold}>
                      <dt>{point.bold.replace(/:$/, '')}</dt>
                      <dd>{point.text}</dd>
                    </div>
                  ))}
                </dl>
                {project.tools.length > 0 && (
                  <ul className="chips">
                    {project.tools.map((tool) => <li key={tool}>{tool}</li>)}
                  </ul>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

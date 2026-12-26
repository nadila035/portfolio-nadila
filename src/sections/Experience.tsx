import { content } from '../content';

export default function Experience() {
  return (
    <section id="pengalaman" className="section experience">
      <h2 className="section-title">Pengalaman</h2>
      <ol>
        {content.experience.map((item) => (
          <li key={item.position}>
            <p className="experience-period">{item.period.replace(' – ', '\u00a0– ')}</p>
            <div>
              <h3>{item.position}</h3>
              <p className="experience-place">{item.organization}</p>
              <ul>
                {item.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

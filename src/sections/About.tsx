import { useRef } from 'react';
import SafeImage from '../components/SafeImage';
import { content } from '../content';
import { useReducedMotion, useScrollProgress, useSeen } from '../hooks';

const { profile, stats, education } = content;
const words = `${profile.intro_1} ${profile.intro_2}`.split(' ');

export default function About() {
  const reduced = useReducedMotion();
  const paragraph = useRef<HTMLParagraphElement>(null);
  const figure = useRef<HTMLDivElement>(null);
  const seen = useSeen(figure, 0.35);

  useScrollProgress(paragraph, (progress, element) => {
    const lit = reduced ? words.length : ((progress - 0.12) / 0.42) * words.length;
    element.querySelectorAll<HTMLElement>('.word').forEach((word, index) => {
      word.style.opacity = index < lit ? '1' : '0.28';
    });
  });

  return (
    <section id="tentang" className="section about grid-paper">
      <div className={`about-figure ${seen ? 'is-seen' : ''}`} ref={figure}>
        <div className="polaroid">
          <SafeImage src={profile.photo} alt={`Foto ${profile.full_name}`} fallback={profile.full_name} width={1039} height={1600} />
          <p>{profile.nickname}</p>
        </div>
        <ul className="bubbles">
          {stats.map((stat) => (
            <li key={stat.label}>
              <strong>{stat.value}</strong> {stat.label}
            </li>
          ))}
        </ul>
      </div>
      <div className="about-copy">
        <h2>Halo!</h2>
        <p className="about-text" ref={paragraph}>
          <span className="sr-only">{words.join(' ')}</span>
          <span aria-hidden="true">
            {words.map((word, index) => (
              <span className="word" key={index}>{word} </span>
            ))}
          </span>
        </p>
        <h3>Pendidikan</h3>
        <ul className="education">
          {education.map((item) => (
            <li key={item.school}>
              <strong>{item.degree}</strong>
              <span>{item.school}</span>
              <span>{item.period}. {item.note}.</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

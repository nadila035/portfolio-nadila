import { useRef } from 'react';
import { content } from '../content';
import { useReducedMotion, useScrollProgress } from '../hooks';

const tools = content.skills.flatMap((group) => group.toolkit);
const middle = Math.ceil(tools.length / 2);
const rows = [tools.slice(0, middle), tools.slice(middle)];

export default function Ribbons() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useScrollProgress(ref, (progress, element) => {
    element.style.setProperty('--shift', reduced ? '0' : String(progress - 0.5));
  });
  return (
    <div className="ribbons" ref={ref} aria-hidden="true">
      {rows.map((row, index) => (
        <div className="ribbon" key={index}>
          {[0, 1, 2].flatMap((copy) => row.map((tool) => <span key={`${copy}-${tool}`}>{tool}</span>))}
        </div>
      ))}
    </div>
  );
}

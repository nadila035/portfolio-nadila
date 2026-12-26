import { useEffect, useRef } from 'react';
import type { Certificate } from '../content';
import SafeImage from './SafeImage';

type Props = {
  items: Certificate[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
};

export default function Lightbox({ items, index, onChange, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef(0);
  const item = items[index];
  const go = (step: number) => onChange((index + step + items.length) % items.length);

  useEffect(() => {
    const element = dialog.current;
    const opener = document.activeElement as HTMLElement | null;
    element?.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
      element?.close();
      opener?.focus();
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label={item.title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => event.target === dialog.current && onClose()}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') go(1);
        if (event.key === 'ArrowLeft') go(-1);
      }}
      onTouchStart={(event) => (touchX.current = event.touches[0].clientX)}
      onTouchEnd={(event) => {
        const distance = event.changedTouches[0].clientX - touchX.current;
        if (items.length > 1 && Math.abs(distance) > 50) go(distance < 0 ? 1 : -1);
      }}
    >
      <figure>
        <SafeImage key={item.image} src={item.image} alt={`Sertifikat ${item.title}`} fallback={item.title} />
        <figcaption>
          <strong>{item.title}</strong>
          <span>{item.issuer}, {item.date}</span>
        </figcaption>
      </figure>
      <div className="lightbox-actions">
        {items.length > 1 && (
          <>
            <button type="button" className="round" onClick={() => go(-1)} aria-label="Sertifikat sebelumnya">←</button>
            <span>{index + 1} dari {items.length}</span>
            <button type="button" className="round" onClick={() => go(1)} aria-label="Sertifikat berikutnya">→</button>
          </>
        )}
        <button type="button" className="button" onClick={onClose}>Tutup</button>
      </div>
    </dialog>
  );
}

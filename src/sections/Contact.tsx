import Mascot from '../components/Mascot';
import { content, navigation, visibleContacts } from '../content';

export default function Contact() {
  const { full_name, city, email } = content.profile;
  return (
    <footer id="kontak" className="contact">
      <div className="contact-copy">
        <h2>Punya data yang perlu dirapikan?</h2>
        <p>Kirim pesan lewat email atau LinkedIn.</p>
        <a className="contact-email" href={`mailto:${email}`}>{email}</a>
        <ul>
          {visibleContacts.map((item) => (
            <li key={item.label}>
              <a
                className="button"
                href={item.url}
                {...(item.url.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <Mascot />
      <div className="contact-foot">
        <nav aria-label="Menu bawah">
          {navigation.filter((item) => item.id !== 'kontak').map((item) => (
            <a key={item.id} href={`#${item.id}`}>{item.label}</a>
          ))}
        </nav>
        <p>{full_name}, {city}</p>
      </div>
    </footer>
  );
}

import raw from './data/content.json';

export type Role = { title: string; meta: string; desc: string; color: string; cutout: string };
export type Project = {
  title: string;
  period: string;
  role: string;
  tagline: string;
  points: { bold: string; text: string }[];
  tools: string[];
  link_label: string;
  link_url: string;
  background: string;
  text_color: string;
  highlight: string;
  tilt: number;
};
export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  category: string;
  image: string;
  featured?: boolean;
  group?: string;
};
export type JourneyYear = {
  year: number;
  place: string;
  color: string;
  pages: { caption: string; image: string }[];
};
export type Content = {
  draft_mode: boolean;
  profile: {
    full_name: string;
    nickname: string;
    greeting: string;
    intro_1: string;
    intro_2: string;
    city: string;
    email: string;
    photo: string;
    cutout: string;
  };
  hero: Role[];
  stats: { value: string; label: string }[];
  education: { degree: string; school: string; period: string; note: string }[];
  projects: Project[];
  experience: { period: string; position: string; organization: string; points: string[] }[];
  skills: { role: string; toolkit: string[]; hard_skills: string[] }[];
  soft_skills: string[];
  certificates: Certificate[];
  journey: JourneyYear[];
  contact: { label: string; url: string }[];
};

export const content = raw as Content;

/** Teks yang masih berupa isian, contoh "[ISI: judul proyek 1]". */
export const isPlaceholder = (text: string) => text.trim().startsWith('[ISI');

/** Teks yang boleh tampil. Isian kosong hanya terlihat saat draft_mode true. */
export const visible = (text: string) =>
  text.trim() !== '' && (content.draft_mode || !isPlaceholder(text));

export const visibleProjects = content.projects.filter((project) => visible(project.title));
export const visibleContacts = content.contact.filter((item) => item.url.trim() !== '');

export const navigation = [
  { id: 'tentang', label: 'Tentang' },
  ...(visibleProjects.length > 0 ? [{ id: 'proyek', label: 'Proyek' }] : []),
  { id: 'pengalaman', label: 'Pengalaman' },
  { id: 'keahlian', label: 'Keahlian' },
  { id: 'sertifikat', label: 'Sertifikat' },
  { id: 'perjalanan', label: 'Perjalanan' },
  { id: 'kontak', label: 'Kontak' },
];

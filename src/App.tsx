import Header from './components/Header';
import { content, visibleProjects } from './content';
import About from './sections/About';
import Certificates from './sections/Certificates';
import Contact from './sections/Contact';
import Experience from './sections/Experience';
import Hero from './sections/Hero';
import Journey from './sections/Journey';
import Projects from './sections/Projects';
import Ribbons from './sections/Ribbons';
import Skills from './sections/Skills';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#tentang">Langsung ke isi</a>
      <Header />
      <main>
        <Hero />
        <Ribbons />
        <About />
        {visibleProjects.length > 0 && <Projects />}
        <Experience />
        <Skills />
        <Certificates />
        <Journey />
      </main>
      <Contact />
      {content.draft_mode && <p className="draft-badge">Mode draf</p>}
    </>
  );
}

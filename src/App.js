import { FiDownload } from 'react-icons/fi';
import About from './components/About';
import Contact from './components/Contact';
import Home from './components/Home';
import Navbar from './components/Navbar';
import Skills from './components/Skills';
import Work from './components/Work';
import portrait from './assets/IMG_4978.jpg';
import { education, experience } from './data/data';

const cvUrl = `${process.env.PUBLIC_URL}/Sifen-Tesfa-Tusguri-CV.pdf`;

function Timeline({ id, title, entries }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      <ol className="timeline">
        {entries.map(({ organization, role, period }) => (
          <li key={organization}>
            <p className="eyebrow">{period}</p>
            <h3>{role}</h3>
            <p>{organization}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Home cvUrl={cvUrl} />
        <Work />
        <About portrait={portrait} />
        <Skills />
        <div className="section section-tint">
          <div className="shell career-grid">
            <Timeline id="experience" title="Professional experience" entries={experience} />
            <Timeline id="education" title="Education" entries={education} />
          </div>
        </div>
        <section id="cv" className="shell section" aria-labelledby="cv-title">
          <div className="cv-panel">
            <div>
              <h2 id="cv-title">Curriculum vitae</h2>
              <p>Education, experience, skills, and selected projects in a one-page PDF.</p>
            </div>
            <a className="button primary" href={cvUrl} download><FiDownload aria-hidden="true" /> Download CV (PDF)</a>
          </div>
        </section>
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="shell"><span>Sifen Tesfa Tusguri</span><a href="#home">Back to top</a></div>
      </footer>
    </>
  );
}

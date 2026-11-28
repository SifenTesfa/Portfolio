import { FiBarChart2, FiCode, FiDownload, FiGithub, FiLayers, FiMapPin } from 'react-icons/fi';
import { github, projects } from '../data/data';

const icons = [FiLayers, FiBarChart2, FiCode];

export default function Home({ cvUrl }) {
  return (
    <section className="hero" id="home" aria-labelledby="home-title">
      <div className="shell hero-layout">
        <div className="hero-copy">
          <p className="eyebrow location"><FiMapPin aria-hidden="true" /> Messina, Italy</p>
          <h1 id="home-title">Sifen Tesfa Tusguri</h1>
          <p className="hero-role">Data Scientist <span>|</span> Machine Learning</p>
          <p className="hero-lead">Turning complex data into meaningful insights and intelligent solutions.</p>
          <p className="hero-description">I am an MSc Data Science student with a background in software engineering, specializing in machine learning, computer vision, statistical analysis and data-driven applications.</p>
          <div className="actions">
            <a className="button primary" href="#projects">Explore My Projects</a>
            <a className="button secondary" href={cvUrl} download><FiDownload aria-hidden="true" /> Download CV</a>
            <a className="button text-button" href={github}><FiGithub aria-hidden="true" /> GitHub</a>
          </div>
        </div>
        <aside className="expertise dark" aria-labelledby="expertise-title">
          <h2 className="eyebrow" id="expertise-title">Areas of expertise</h2>
          <ul>
            {projects.map(({ id, expertise, preview }, index) => {
              const Icon = icons[index];
              return (
                <li key={id}>
                  <a href={`#${id}`} onClick={() => {
                    const details = document.getElementById(id)?.querySelector('details');
                    if (details) details.open = true;
                  }}>
                    <Icon aria-hidden="true" />
                    <span><strong>{expertise}</strong><small>{preview}</small></span>
                  </a>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </section>
  );
}

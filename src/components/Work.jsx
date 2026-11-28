import { useEffect } from 'react';
import { FiChevronDown, FiGithub } from 'react-icons/fi';
import { projects } from '../data/data';

export default function Work() {
  useEffect(() => {
    function openLinkedProject() {
      const target = document.getElementById(window.location.hash.slice(1));
      const details = target?.matches('.project') && target.querySelector('details');
      if (details) details.open = true;
    }

    openLinkedProject();
    window.addEventListener('hashchange', openLinkedProject);
    return () => window.removeEventListener('hashchange', openLinkedProject);
  }, []);

  return (
    <section className="shell section" id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Featured projects</h2>
      <div className="project-grid">
        {projects.map(({ id, title, category, problem, methodology, tools, workflow, repository, results }) => (
          <article className="project" id={id} key={id} tabIndex={-1}>
            <p className="eyebrow">{category}</p>
            <h3>{title}</h3>
            <p className="problem">{problem}</p>
            <ul className="tags" aria-label="Technologies">
              {tools.map(tool => <li key={tool}>{tool}</li>)}
            </ul>
            {workflow && (
              <ol className="workflow" aria-label="Classification workflow">
                {workflow.map(step => <li key={step}>{step}</li>)}
              </ol>
            )}
            <details>
              <summary>Project details <FiChevronDown aria-hidden="true" /></summary>
              <h4>Methodology</h4>
              <p>{methodology}</p>
              {results && <><h4>Results</h4><p>{results}</p></>}
            </details>
            {repository && <a className="project-repository" href={repository.url}><FiGithub aria-hidden="true" /> {repository.label}</a>}
          </article>
        ))}
      </div>
    </section>
  );
}

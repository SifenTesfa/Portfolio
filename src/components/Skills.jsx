import { FiBarChart2, FiCode, FiDatabase, FiGitBranch, FiLayers, FiTerminal } from 'react-icons/fi';
import { skillGroups } from '../data/data';

const icons = [FiTerminal, FiLayers, FiBarChart2, FiDatabase, FiCode, FiGitBranch];

export default function Skills() {
  return (
    <section className="section section-tint" id="skills" aria-labelledby="skills-title">
      <div className="shell">
        <h2 id="skills-title">Technical skills</h2>
        <div className="skills-grid">
          {skillGroups.map(({ title, skills }, index) => {
            const Icon = icons[index];
            return (
              <article className="skill-card" key={title}>
                <Icon className="section-icon" aria-hidden="true" />
                <h3>{title}</h3>
                <ul className="tags" aria-label={title}>
                  {skills.map(skill => <li key={skill}>{skill}</li>)}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

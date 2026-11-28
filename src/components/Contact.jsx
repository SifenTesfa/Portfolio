import { FiGithub, FiMail } from 'react-icons/fi';
import { email, github } from '../data/data';

export default function Contact() {
  return (
    <section id="contact" className="section contact dark" aria-labelledby="contact-title">
      <div className="shell contact-layout">
        <div>
          <h2 id="contact-title">Contact</h2>
          <p>Get in touch about data science and machine learning opportunities.</p>
        </div>
        <div className="actions">
          <a className="button primary" href={`mailto:${email}`}><FiMail aria-hidden="true" /> {email}</a>
          <a className="button secondary" href={github}><FiGithub aria-hidden="true" /> GitHub</a>
        </div>
      </div>
    </section>
  );
}

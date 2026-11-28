import { useEffect, useRef, useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

const links = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Experience', 'experience'],
  ['Education', 'education'],
  ['Contact', 'contact'],
];

export default function Navbar() {
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState('home');
  const menuButton = useRef(null);
  const header = useRef(null);

  useEffect(() => {
    const sections = links.map(([, id]) => document.getElementById(id));
    let frame = 0;

    function update() {
      frame = 0;
      const marker = header.current.offsetHeight + Math.min(140, window.innerHeight * 0.23);
      const matchingHash = document.getElementById(window.location.hash.slice(1));
      const atBottom = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
      const visible = sections.filter(section => {
        const { top, bottom } = section.getBoundingClientRect();
        return top <= marker && bottom > marker;
      });
      if (atBottom) {
        setActive('contact');
      } else if (visible.length) {
        setActive((visible.find(section => section === matchingHash) || visible[0]).id);
      } else {
        const passed = sections.filter(section => section.getBoundingClientRect().top <= marker);
        setActive(passed.sort((a, b) => b.offsetTop - a.offsetTop)[0]?.id || 'home');
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function handleHashChange() {
      setExpanded(false);
      schedule();
    }

    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(document.querySelector('main'));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', handleHashChange);
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  function handleKeyDown(event) {
    if (event.key === 'Escape' && expanded) {
      setExpanded(false);
      menuButton.current.focus();
    }
  }

  return (
    <header className="site-header" ref={header} onKeyDown={handleKeyDown}>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="shell nav-layout">
        <a href="#home" className="brand" onClick={() => setExpanded(false)}>
          <span className="monogram" aria-hidden="true">ST</span>
          <span>Sifen Tesfa</span>
        </a>
        <button className="menu-toggle" type="button" ref={menuButton}
          aria-controls="navigation" aria-expanded={expanded}
          aria-label={expanded ? 'Close menu' : 'Open menu'}
          onClick={() => setExpanded(!expanded)}>
          {expanded ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
        <nav id="navigation" className={expanded ? 'nav-links is-open' : 'nav-links'} aria-label="Main">
          {links.map(([label, id]) => (
            <a href={`#${id}`} key={id} aria-current={active === id ? 'location' : undefined}
              onClick={() => setExpanded(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default function About({ portrait }) {
  return (
    <section id="about" className="shell section about" aria-labelledby="about-title">
      <div>
        <h2 id="about-title">About me</h2>
        <p className="about-lead">From building software to working with data.</p>
        <p>I’m pursuing an MSc in Data Science at the University of Messina after completing a BSc in Computer Science and Engineering. My background in software development informs how I approach projects that combine code, statistics, and machine learning.</p>
      </div>
      <figure className="portrait-frame">
        <img className="portrait" src={portrait} alt="Sifen Tesfa Tusguri" width="1179" height="1553" loading="lazy" decoding="async" />
      </figure>
    </section>
  );
}

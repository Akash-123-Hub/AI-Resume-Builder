import {
  ContactLine,
  BulletText,
  filterEducation,
  filterExperience,
  filterProjects,
  filterCerts,
} from './shared';

export default function MinimalTemplate({ resume }) {
  const { personal, education, skills, experience, internships, projects, certifications, achievements, languages } = resume;
  const edu = filterEducation(education);
  const exp = filterExperience(experience);
  const intern = filterExperience(internships);
  const projs = filterProjects(projects);
  const certs = filterCerts(certifications);

  const Section = ({ title, children }) => (
    <section className="min-section">
      <h2>{title}</h2>
      {children}
    </section>
  );

  return (
    <div className="tpl tpl-minimal">
      <h1 className="min-name">{personal.fullName || 'Your Name'}</h1>
      <ContactLine personal={personal} />

      {personal.careerObjective && (
        <Section title="About">
          <p>{personal.careerObjective}</p>
        </Section>
      )}

      {exp.length > 0 && (
        <Section title="Work">
          {exp.map((e) => (
            <div key={e.id} className="min-entry">
              <div className="min-row">
                <span>{e.role} @ {e.company}</span>
                <span className="min-date">{e.startDate}–{e.current ? 'Now' : e.endDate}</span>
              </div>
              <BulletText text={e.description} />
            </div>
          ))}
        </Section>
      )}

      {intern.length > 0 && (
        <Section title="Internships">
          {intern.map((e) => (
            <div key={e.id} className="min-entry">
              <div className="min-row">
                <span>{e.role} @ {e.company}</span>
                <span className="min-date">{e.startDate}–{e.current ? 'Now' : e.endDate}</span>
              </div>
              <BulletText text={e.description} />
            </div>
          ))}
        </Section>
      )}

      {edu.length > 0 && (
        <Section title="Education">
          {edu.map((e) => (
            <div key={e.id} className="min-entry">
              <div className="min-row">
                <span>{e.degree} — {e.institution}</span>
                <span className="min-date">{e.endYear}</span>
              </div>
            </div>
          ))}
        </Section>
      )}

      {skills.length > 0 && (
        <Section title="Skills">
          <p>{skills.join(' / ')}</p>
        </Section>
      )}

      {projs.length > 0 && (
        <Section title="Projects">
          {projs.map((p) => (
            <div key={p.id} className="min-entry">
              <strong>{p.name}</strong>
              {p.technologies && <span className="min-tech"> ({p.technologies})</span>}
              <BulletText text={p.description} />
            </div>
          ))}
        </Section>
      )}

      {certs.length > 0 && (
        <Section title="Certs">
          {certs.map((c) => (
            <p key={c.id}>{c.name} · {c.issuer} · {c.date}</p>
          ))}
        </Section>
      )}

      {achievements.length > 0 && (
        <Section title="Awards">
          <ul>{achievements.map((a, i) => <li key={i}>{a}</li>)}</ul>
        </Section>
      )}

      {languages.length > 0 && (
        <Section title="Languages">
          <p>{languages.join(' / ')}</p>
        </Section>
      )}
    </div>
  );
}

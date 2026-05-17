import {
  ContactLine,
  BulletText,
  filterEducation,
  filterExperience,
  filterProjects,
  filterCerts,
} from './shared';

export default function ClassicTemplate({ resume }) {
  const { personal, education, skills, experience, internships, projects, certifications, achievements, languages } = resume;
  const edu = filterEducation(education);
  const exp = filterExperience(experience);
  const intern = filterExperience(internships);
  const projs = filterProjects(projects);
  const certs = filterCerts(certifications);

  return (
    <div className="tpl tpl-classic">
      <header className="tpl-header">
        <h1>{personal.fullName || 'Your Name'}</h1>
        <ContactLine personal={personal} />
      </header>
      <hr />

      {personal.careerObjective && (
        <section>
          <h2>Professional Summary</h2>
          <p className="summary">{personal.careerObjective}</p>
        </section>
      )}

      {exp.length > 0 && (
        <section>
          <h2>Professional Experience</h2>
          {exp.map((e) => (
            <div key={e.id} className="entry">
              <p className="entry-title"><em>{e.role}</em>, {e.company}</p>
              <p className="entry-date">{e.startDate}{e.current ? ' – Present' : e.endDate ? ` – ${e.endDate}` : ''}{e.location ? ` · ${e.location}` : ''}</p>
              <BulletText text={e.description} />
            </div>
          ))}
        </section>
      )}

      {intern.length > 0 && (
        <section>
          <h2>Internships</h2>
          {intern.map((e) => (
            <div key={e.id} className="entry">
              <p className="entry-title"><em>{e.role}</em>, {e.company}</p>
              <p className="entry-date">{e.startDate}{e.current ? ' – Present' : e.endDate ? ` – ${e.endDate}` : ''}</p>
              <BulletText text={e.description} />
            </div>
          ))}
        </section>
      )}

      {edu.length > 0 && (
        <section>
          <h2>Education</h2>
          {edu.map((e) => (
            <div key={e.id} className="entry">
              <p className="entry-title"><strong>{e.institution}</strong></p>
              <p>{[e.degree, e.field].filter(Boolean).join(', ')} · {e.startYear}–{e.endYear}{e.gpa ? ` · GPA ${e.gpa}` : ''}</p>
            </div>
          ))}
        </section>
      )}

      {skills.length > 0 && (
        <section>
          <h2>Technical Skills</h2>
          <p>{skills.join(', ')}</p>
        </section>
      )}

      {projs.length > 0 && (
        <section>
          <h2>Projects</h2>
          {projs.map((p) => (
            <div key={p.id} className="entry">
              <p className="entry-title"><strong>{p.name}</strong>{p.technologies ? ` — ${p.technologies}` : ''}</p>
              <BulletText text={p.description} />
            </div>
          ))}
        </section>
      )}

      {certs.length > 0 && (
        <section>
          <h2>Certifications</h2>
          <ul className="plain-list">
            {certs.map((c) => (
              <li key={c.id}>{c.name}{c.issuer ? `, ${c.issuer}` : ''}{c.date ? ` (${c.date})` : ''}</li>
            ))}
          </ul>
        </section>
      )}

      {achievements.length > 0 && (
        <section>
          <h2>Achievements</h2>
          <ul>{achievements.map((a, i) => <li key={i}>{a}</li>)}</ul>
        </section>
      )}

      {languages.length > 0 && (
        <section>
          <h2>Languages</h2>
          <p>{languages.join(', ')}</p>
        </section>
      )}
    </div>
  );
}

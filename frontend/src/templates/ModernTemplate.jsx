import {
  ContactLine,
  BulletText,
  filterEducation,
  filterExperience,
  filterProjects,
  filterCerts,
} from './shared';

export default function ModernTemplate({ resume }) {
  const { personal, education, skills, experience, internships, projects, certifications, achievements, languages } = resume;
  const edu = filterEducation(education);
  const exp = filterExperience(experience);
  const intern = filterExperience(internships);
  const projs = filterProjects(projects);
  const certs = filterCerts(certifications);

  return (
    <div className="tpl tpl-modern">
      <header className="tpl-header">
        <h1>{personal.fullName || 'Your Name'}</h1>
        <ContactLine personal={personal} />
      </header>

      {personal.careerObjective && (
        <section>
          <h2>Objective</h2>
          <p>{personal.careerObjective}</p>
        </section>
      )}

      {skills.length > 0 && (
        <section>
          <h2>Skills</h2>
          <p className="skills-line">{skills.join(' · ')}</p>
        </section>
      )}

      {edu.length > 0 && (
        <section>
          <h2>Education</h2>
          {edu.map((e) => (
            <div key={e.id} className="entry">
              <div className="entry-head">
                <strong>{e.institution}</strong>
                <span>{e.startYear}{e.endYear ? ` – ${e.endYear}` : ''}</span>
              </div>
              <p>{[e.degree, e.field].filter(Boolean).join(', ')}{e.gpa ? ` · GPA: ${e.gpa}` : ''}</p>
            </div>
          ))}
        </section>
      )}

      {exp.length > 0 && (
        <section>
          <h2>Experience</h2>
          {exp.map((e) => (
            <div key={e.id} className="entry">
              <div className="entry-head">
                <strong>{e.role}{e.company ? ` — ${e.company}` : ''}</strong>
                <span>{e.startDate}{e.current ? ' – Present' : e.endDate ? ` – ${e.endDate}` : ''}</span>
              </div>
              {e.location && <p className="meta">{e.location}</p>}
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
              <div className="entry-head">
                <strong>{e.role}{e.company ? ` — ${e.company}` : ''}</strong>
                <span>{e.startDate}{e.current ? ' – Present' : e.endDate ? ` – ${e.endDate}` : ''}</span>
              </div>
              <BulletText text={e.description} />
            </div>
          ))}
        </section>
      )}

      {projs.length > 0 && (
        <section>
          <h2>Projects</h2>
          {projs.map((p) => (
            <div key={p.id} className="entry">
              <div className="entry-head">
                <strong>{p.name}</strong>
                {p.technologies && <span>{p.technologies}</span>}
              </div>
              <BulletText text={p.description} />
              {p.link && <p className="meta">{p.link}</p>}
            </div>
          ))}
        </section>
      )}

      {certs.length > 0 && (
        <section>
          <h2>Certifications</h2>
          {certs.map((c) => (
            <p key={c.id} className="cert-line">
              <strong>{c.name}</strong>
              {c.issuer && ` — ${c.issuer}`}
              {c.date && ` (${c.date})`}
            </p>
          ))}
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
          <p>{languages.join(' · ')}</p>
        </section>
      )}
    </div>
  );
}

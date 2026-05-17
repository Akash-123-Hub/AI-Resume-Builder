import {
  ContactLine,
  BulletText,
  filterEducation,
  filterExperience,
  filterProjects,
  filterCerts,
} from './shared';

export default function CreativeTemplate({ resume }) {
  const { personal, education, skills, experience, internships, projects, certifications, achievements, languages } = resume;
  const edu = filterEducation(education);
  const exp = filterExperience(experience);
  const intern = filterExperience(internships);
  const projs = filterProjects(projects);
  const certs = filterCerts(certifications);

  return (
    <div className="tpl tpl-creative">
      <aside className="creative-sidebar">
        <h1>{personal.fullName || 'Your Name'}</h1>
        <ContactLine personal={personal} />

        {skills.length > 0 && (
          <div className="sidebar-block">
            <h3>Skills</h3>
            <ul>{skills.map((s, i) => <li key={i}>{s}</li>)}</ul>
          </div>
        )}

        {languages.length > 0 && (
          <div className="sidebar-block">
            <h3>Languages</h3>
            <ul>{languages.map((l, i) => <li key={i}>{l}</li>)}</ul>
          </div>
        )}

        {certs.length > 0 && (
          <div className="sidebar-block">
            <h3>Certifications</h3>
            <ul>
              {certs.map((c) => (
                <li key={c.id}>{c.name}<br /><small>{c.issuer} · {c.date}</small></li>
              ))}
            </ul>
          </div>
        )}
      </aside>

      <main className="creative-main">
        {personal.careerObjective && (
          <section>
            <h2>Profile</h2>
            <p>{personal.careerObjective}</p>
          </section>
        )}

        {exp.length > 0 && (
          <section>
            <h2>Experience</h2>
            {exp.map((e) => (
              <div key={e.id} className="entry">
                <h4>{e.role}</h4>
                <p className="meta">{e.company} · {e.startDate}–{e.current ? 'Present' : e.endDate}</p>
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
                <h4>{e.role}</h4>
                <p className="meta">{e.company}</p>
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
                <h4>{e.institution}</h4>
                <p>{e.degree}, {e.field} · {e.endYear}</p>
              </div>
            ))}
          </section>
        )}

        {projs.length > 0 && (
          <section>
            <h2>Projects</h2>
            {projs.map((p) => (
              <div key={p.id} className="entry">
                <h4>{p.name}</h4>
                <p className="meta">{p.technologies}</p>
                <BulletText text={p.description} />
              </div>
            ))}
          </section>
        )}

        {achievements.length > 0 && (
          <section>
            <h2>Achievements</h2>
            <ul>{achievements.map((a, i) => <li key={i}>{a}</li>)}</ul>
          </section>
        )}
      </main>
    </div>
  );
}

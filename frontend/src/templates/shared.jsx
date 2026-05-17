export function hasContent(arr) {
  return Array.isArray(arr) && arr.some((item) => {
    if (typeof item === 'string') return item.trim().length > 0;
    return Object.values(item).some((v) => v && String(v).trim());
  });
}

export function filterExperience(items) {
  return (items || []).filter((e) => e.company || e.role || e.description);
}

export function filterEducation(items) {
  return (items || []).filter((e) => e.institution || e.degree);
}

export function filterProjects(items) {
  return (items || []).filter((p) => p.name || p.description);
}

export function filterCerts(items) {
  return (items || []).filter((c) => c.name);
}

export function ContactLine({ personal }) {
  const parts = [
    personal.email,
    personal.phone,
    personal.address,
    personal.linkedin,
    personal.github,
    personal.portfolio,
  ].filter(Boolean);

  if (!parts.length) return null;
  return <p className="resume-contact">{parts.join(' · ')}</p>;
}

export function BulletText({ text }) {
  if (!text) return null;
  const lines = text.split('\n').filter((l) => l.trim());
  if (lines.length <= 1) return <p>{text}</p>;
  return (
    <ul>
      {lines.map((line, i) => (
        <li key={i}>{line.replace(/^[-•]\s*/, '')}</li>
      ))}
    </ul>
  );
}

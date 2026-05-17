import FormSection from './FormSection';

export default function PersonalSection({ data, onChange }) {
  const fields = [
    { key: 'fullName', label: 'Full Name', type: 'text', required: true },
    { key: 'email', label: 'Email', type: 'email' },
    { key: 'phone', label: 'Phone', type: 'tel' },
    { key: 'address', label: 'Address', type: 'text' },
    { key: 'linkedin', label: 'LinkedIn URL', type: 'url' },
    { key: 'github', label: 'GitHub URL', type: 'url' },
    { key: 'portfolio', label: 'Portfolio URL', type: 'url' },
  ];

  return (
    <FormSection title="Personal Details">
      <div className="form-grid">
        {fields.map((f) => (
          <label key={f.key} className="form-field">
            <span>{f.label}</span>
            <input
              type={f.type}
              value={data[f.key] || ''}
              onChange={(e) => onChange(f.key, e.target.value)}
              placeholder={f.label}
            />
          </label>
        ))}
      </div>
      <label className="form-field full-width">
        <span>Career Objective</span>
        <textarea
          rows={4}
          value={data.careerObjective || ''}
          onChange={(e) => onChange('careerObjective', e.target.value)}
          placeholder="Brief professional summary targeting your desired role…"
        />
      </label>
    </FormSection>
  );
}

const TEMPLATES = [
  { id: 'modern', name: 'Modern', desc: 'Clean blue accent' },
  { id: 'classic', name: 'Classic', desc: 'Traditional serif' },
  { id: 'minimal', name: 'Minimal', desc: 'Simple black & white' },
  { id: 'creative', name: 'Creative', desc: 'Bold sidebar layout' },
];

export default function TemplateSelector({ selected, onSelect }) {
  return (
    <div className="template-selector">
      <h3 className="section-label">Resume Template</h3>
      <div className="template-grid">
        {TEMPLATES.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`template-card ${selected === t.id ? 'active' : ''}`}
            onClick={() => onSelect(t.id)}
          >
            <span className={`template-swatch swatch-${t.id}`} />
            <span className="template-name">{t.name}</span>
            <span className="template-desc">{t.desc}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

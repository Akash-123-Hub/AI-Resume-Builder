import FormSection from './FormSection';
import { emptyExperience } from '../../utils/initialState';

export default function ExperienceSection({ title, items, onChange }) {
  const updateItem = (id, field, value) => {
    onChange(items.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  };

  const removeItem = (id) => {
    if (items.length <= 1) return;
    onChange(items.filter((item) => item.id !== id));
  };

  const addItem = () => onChange([...items, emptyExperience()]);

  return (
    <FormSection title={title} onAdd={addItem} addLabel={`Add ${title}`}>
      {items.map((item, index) => (
        <div key={item.id} className="repeatable-block">
          <div className="block-header">
            <span>{title} {index + 1}</span>
            {items.length > 1 && (
              <button type="button" className="btn-remove" onClick={() => removeItem(item.id)}>
                Remove
              </button>
            )}
          </div>
          <div className="form-grid">
            <label className="form-field">
              <span>Company</span>
              <input value={item.company} onChange={(e) => updateItem(item.id, 'company', e.target.value)} />
            </label>
            <label className="form-field">
              <span>Role / Title</span>
              <input value={item.role} onChange={(e) => updateItem(item.id, 'role', e.target.value)} />
            </label>
            <label className="form-field">
              <span>Location</span>
              <input value={item.location} onChange={(e) => updateItem(item.id, 'location', e.target.value)} />
            </label>
            <label className="form-field">
              <span>Start Date</span>
              <input value={item.startDate} onChange={(e) => updateItem(item.id, 'startDate', e.target.value)} placeholder="Jan 2022" />
            </label>
            <label className="form-field">
              <span>End Date</span>
              <input
                value={item.endDate}
                onChange={(e) => updateItem(item.id, 'endDate', e.target.value)}
                placeholder="Present"
                disabled={item.current}
              />
            </label>
            <label className="form-field checkbox-field">
              <input
                type="checkbox"
                checked={item.current}
                onChange={(e) => updateItem(item.id, 'current', e.target.checked)}
              />
              <span>Currently working here</span>
            </label>
          </div>
          <label className="form-field full-width">
            <span>Description</span>
            <textarea
              rows={3}
              value={item.description}
              onChange={(e) => updateItem(item.id, 'description', e.target.value)}
              placeholder="Key responsibilities and achievements…"
            />
          </label>
        </div>
      ))}
    </FormSection>
  );
}

import FormSection from './FormSection';
import { emptyProject } from '../../utils/initialState';

export default function ProjectsSection({ items, onChange }) {
  const updateItem = (id, field, value) => {
    onChange(items.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  };

  const removeItem = (id) => {
    if (items.length <= 1) return;
    onChange(items.filter((item) => item.id !== id));
  };

  const addItem = () => onChange([...items, emptyProject()]);

  return (
    <FormSection title="Projects" onAdd={addItem} addLabel="Add Project">
      {items.map((item, index) => (
        <div key={item.id} className="repeatable-block">
          <div className="block-header">
            <span>Project {index + 1}</span>
            {items.length > 1 && (
              <button type="button" className="btn-remove" onClick={() => removeItem(item.id)}>
                Remove
              </button>
            )}
          </div>
          <div className="form-grid">
            <label className="form-field">
              <span>Project Name</span>
              <input value={item.name} onChange={(e) => updateItem(item.id, 'name', e.target.value)} />
            </label>
            <label className="form-field">
              <span>Technologies</span>
              <input value={item.technologies} onChange={(e) => updateItem(item.id, 'technologies', e.target.value)} placeholder="React, Node.js" />
            </label>
            <label className="form-field full-width">
              <span>Project Link</span>
              <input value={item.link} onChange={(e) => updateItem(item.id, 'link', e.target.value)} type="url" />
            </label>
          </div>
          <label className="form-field full-width">
            <span>Description</span>
            <textarea
              rows={3}
              value={item.description}
              onChange={(e) => updateItem(item.id, 'description', e.target.value)}
            />
          </label>
        </div>
      ))}
    </FormSection>
  );
}

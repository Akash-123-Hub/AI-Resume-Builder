import FormSection from './FormSection';
import { emptyEducation } from '../../utils/initialState';

export default function EducationSection({ items, onChange }) {
  const updateItem = (id, field, value) => {
    onChange(items.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  };

  const removeItem = (id) => {
    if (items.length <= 1) return;
    onChange(items.filter((item) => item.id !== id));
  };

  const addItem = () => onChange([...items, emptyEducation()]);

  return (
    <FormSection title="Education" onAdd={addItem} addLabel="Add Education">
      {items.map((item, index) => (
        <div key={item.id} className="repeatable-block">
          <div className="block-header">
            <span>Education {index + 1}</span>
            {items.length > 1 && (
              <button type="button" className="btn-remove" onClick={() => removeItem(item.id)}>
                Remove
              </button>
            )}
          </div>
          <div className="form-grid">
            <label className="form-field">
              <span>Institution</span>
              <input value={item.institution} onChange={(e) => updateItem(item.id, 'institution', e.target.value)} />
            </label>
            <label className="form-field">
              <span>Degree</span>
              <input value={item.degree} onChange={(e) => updateItem(item.id, 'degree', e.target.value)} />
            </label>
            <label className="form-field">
              <span>Field of Study</span>
              <input value={item.field} onChange={(e) => updateItem(item.id, 'field', e.target.value)} />
            </label>
            <label className="form-field">
              <span>Start Year</span>
              <input value={item.startYear} onChange={(e) => updateItem(item.id, 'startYear', e.target.value)} />
            </label>
            <label className="form-field">
              <span>End Year</span>
              <input value={item.endYear} onChange={(e) => updateItem(item.id, 'endYear', e.target.value)} />
            </label>
            <label className="form-field">
              <span>GPA (optional)</span>
              <input value={item.gpa} onChange={(e) => updateItem(item.id, 'gpa', e.target.value)} />
            </label>
          </div>
        </div>
      ))}
    </FormSection>
  );
}

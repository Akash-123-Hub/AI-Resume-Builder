import FormSection from './FormSection';
import { emptyCertification } from '../../utils/initialState';

export default function CertificationsSection({ items, onChange }) {
  const updateItem = (id, field, value) => {
    onChange(items.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  };

  const removeItem = (id) => {
    if (items.length <= 1) return;
    onChange(items.filter((item) => item.id !== id));
  };

  const addItem = () => onChange([...items, emptyCertification()]);

  return (
    <FormSection title="Certifications" onAdd={addItem} addLabel="Add Certification">
      {items.map((item, index) => (
        <div key={item.id} className="repeatable-block">
          <div className="block-header">
            <span>Certification {index + 1}</span>
            {items.length > 1 && (
              <button type="button" className="btn-remove" onClick={() => removeItem(item.id)}>
                Remove
              </button>
            )}
          </div>
          <div className="form-grid">
            <label className="form-field">
              <span>Certification Name</span>
              <input value={item.name} onChange={(e) => updateItem(item.id, 'name', e.target.value)} />
            </label>
            <label className="form-field">
              <span>Issuer</span>
              <input value={item.issuer} onChange={(e) => updateItem(item.id, 'issuer', e.target.value)} />
            </label>
            <label className="form-field">
              <span>Date</span>
              <input value={item.date} onChange={(e) => updateItem(item.id, 'date', e.target.value)} />
            </label>
          </div>
        </div>
      ))}
    </FormSection>
  );
}

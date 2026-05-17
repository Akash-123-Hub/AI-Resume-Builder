export default function FormSection({ title, children, onAdd, addLabel = 'Add Item' }) {
  return (
    <fieldset className="form-section">
      <legend>{title}</legend>
      {children}
      {onAdd && (
        <button type="button" className="btn btn-outline btn-sm" onClick={onAdd}>
          + {addLabel}
        </button>
      )}
    </fieldset>
  );
}

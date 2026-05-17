import { useState } from 'react';
import FormSection from './FormSection';

export default function SkillsSection({ skills, onChange }) {
  const [input, setInput] = useState('');

  const addSkill = () => {
    const trimmed = input.trim();
    if (!trimmed || skills.includes(trimmed)) return;
    onChange([...skills, trimmed]);
    setInput('');
  };

  const removeSkill = (skill) => onChange(skills.filter((s) => s !== skill));

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill();
    }
  };

  return (
    <FormSection title="Skills">
      <div className="skills-input-row">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a skill and press Enter"
        />
        <button type="button" className="btn btn-outline btn-sm" onClick={addSkill}>
          Add
        </button>
      </div>
      <div className="tag-list">
        {skills.map((skill) => (
          <span key={skill} className="tag">
            {skill}
            <button type="button" onClick={() => removeSkill(skill)} aria-label={`Remove ${skill}`}>
              ×
            </button>
          </span>
        ))}
      </div>
    </FormSection>
  );
}

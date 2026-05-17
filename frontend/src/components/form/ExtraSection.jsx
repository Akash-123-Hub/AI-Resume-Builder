import { useState } from 'react';
import FormSection from './FormSection';

export default function ExtraSection({ achievements, languages, onAchievementsChange, onLanguagesChange }) {
  const [achievementInput, setAchievementInput] = useState('');
  const [languageInput, setLanguageInput] = useState('');

  const addAchievement = () => {
    const trimmed = achievementInput.trim();
    if (!trimmed) return;
    onAchievementsChange([...achievements, trimmed]);
    setAchievementInput('');
  };

  const addLanguage = () => {
    const trimmed = languageInput.trim();
    if (!trimmed) return;
    onLanguagesChange([...languages, trimmed]);
    setLanguageInput('');
  };

  return (
    <>
      <FormSection title="Achievements">
        <div className="skills-input-row">
          <input
            value={achievementInput}
            onChange={(e) => setAchievementInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addAchievement())}
            placeholder="Add an achievement"
          />
          <button type="button" className="btn btn-outline btn-sm" onClick={addAchievement}>
            Add
          </button>
        </div>
        <ul className="bullet-list-form">
          {achievements.map((a, i) => (
            <li key={i}>
              {a}
              <button type="button" onClick={() => onAchievementsChange(achievements.filter((_, j) => j !== i))}>×</button>
            </li>
          ))}
        </ul>
      </FormSection>

      <FormSection title="Languages">
        <div className="skills-input-row">
          <input
            value={languageInput}
            onChange={(e) => setLanguageInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addLanguage())}
            placeholder="e.g. English (Fluent)"
          />
          <button type="button" className="btn btn-outline btn-sm" onClick={addLanguage}>
            Add
          </button>
        </div>
        <div className="tag-list">
          {languages.map((lang) => (
            <span key={lang} className="tag">
              {lang}
              <button type="button" onClick={() => onLanguagesChange(languages.filter((l) => l !== lang))}>×</button>
            </span>
          ))}
        </div>
      </FormSection>
    </>
  );
}

import PersonalSection from './form/PersonalSection';
import EducationSection from './form/EducationSection';
import SkillsSection from './form/SkillsSection';
import ExperienceSection from './form/ExperienceSection';
import ProjectsSection from './form/ProjectsSection';
import CertificationsSection from './form/CertificationsSection';
import ExtraSection from './form/ExtraSection';

export default function ResumeForm({ resume, setResume }) {
  const update = (section, value) => {
    setResume((prev) => ({ ...prev, [section]: value }));
  };

  const updatePersonal = (field, value) => {
    setResume((prev) => ({
      ...prev,
      personal: { ...prev.personal, [field]: value },
    }));
  };

  return (
    <form className="resume-form" onSubmit={(e) => e.preventDefault()}>
      <PersonalSection data={resume.personal} onChange={updatePersonal} />
      <EducationSection items={resume.education} onChange={(v) => update('education', v)} />
      <SkillsSection skills={resume.skills} onChange={(v) => update('skills', v)} />
      <ExperienceSection
        title="Work Experience"
        items={resume.experience}
        onChange={(v) => update('experience', v)}
      />
      <ExperienceSection
        title="Internships"
        items={resume.internships}
        onChange={(v) => update('internships', v)}
      />
      <ProjectsSection items={resume.projects} onChange={(v) => update('projects', v)} />
      <CertificationsSection items={resume.certifications} onChange={(v) => update('certifications', v)} />
      <ExtraSection
        achievements={resume.achievements}
        languages={resume.languages}
        onAchievementsChange={(v) => update('achievements', v)}
        onLanguagesChange={(v) => update('languages', v)}
      />
    </form>
  );
}

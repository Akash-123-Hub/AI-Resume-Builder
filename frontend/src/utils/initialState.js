export const emptyEducation = () => ({
  id: crypto.randomUUID(),
  institution: '',
  degree: '',
  field: '',
  startYear: '',
  endYear: '',
  gpa: '',
});

export const emptyExperience = () => ({
  id: crypto.randomUUID(),
  company: '',
  role: '',
  location: '',
  startDate: '',
  endDate: '',
  current: false,
  description: '',
});

export const emptyProject = () => ({
  id: crypto.randomUUID(),
  name: '',
  technologies: '',
  link: '',
  description: '',
});

export const emptyCertification = () => ({
  id: crypto.randomUUID(),
  name: '',
  issuer: '',
  date: '',
});

export const initialResume = {
  personal: {
    fullName: '',
    email: '',
    phone: '',
    address: '',
    linkedin: '',
    github: '',
    portfolio: '',
    careerObjective: '',
  },
  education: [emptyEducation()],
  skills: [],
  experience: [emptyExperience()],
  internships: [emptyExperience()],
  projects: [emptyProject()],
  certifications: [emptyCertification()],
  achievements: [],
  languages: [],
};

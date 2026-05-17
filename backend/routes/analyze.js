import OpenAI from 'openai';

const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

function buildFallbackAnalysis(resume) {
  const suggestions = [];
  const personal = resume.personal || {};

  if (!personal.careerObjective || personal.careerObjective.length < 50) {
    suggestions.push({
      section: 'Career Objective',
      issue: 'Objective is missing or too brief',
      suggestion: 'Write 2–3 sentences highlighting your target role, years of experience, and top strengths.',
    });
  }

  const skills = resume.skills || [];
  if (skills.length < 5) {
    suggestions.push({
      section: 'Skills',
      issue: 'Limited skills listed',
      suggestion: 'Add 8–12 relevant technical and soft skills aligned with your target job.',
    });
  }

  const experience = resume.experience || [];
  if (experience.length === 0) {
    suggestions.push({
      section: 'Experience',
      issue: 'No work experience added',
      suggestion: 'Include roles with action verbs (Led, Built, Improved) and quantifiable results.',
    });
  }

  const projects = resume.projects || [];
  if (projects.length === 0) {
    suggestions.push({
      section: 'Projects',
      issue: 'No projects listed',
      suggestion: 'Add 2–3 projects with tech stack, your role, and measurable outcomes.',
    });
  }

  let score = 60;
  if (personal.fullName && personal.email) score += 10;
  if (personal.careerObjective?.length > 80) score += 10;
  if (skills.length >= 5) score += 10;
  if (experience.length > 0) score += 10;
  if (projects.length > 0) score += 10;
  score = Math.min(score, 95);

  return {
    score,
    summary: 'Basic analysis completed. Add your OpenAI API key for full AI-powered grammar and wording improvements.',
    suggestions,
    improvedSections: {},
    grammarNotes: ['Connect OpenAI API for detailed grammar and professional wording checks.'],
  };
}

export async function analyzeResume(req, res) {
  try {
    const { resume } = req.body;
    if (!resume) {
      return res.status(400).json({ error: 'Resume data is required' });
    }

    if (!openai) {
      return res.json(buildFallbackAnalysis(resume));
    }

    const prompt = `You are an expert resume coach and career advisor. Analyze this resume JSON and respond ONLY with valid JSON (no markdown) in this exact structure:
{
  "score": <number 0-100>,
  "summary": "<2-3 sentence overall assessment>",
  "suggestions": [
    {"section": "<section name>", "issue": "<problem>", "suggestion": "<specific improvement>"}
  ],
  "improvedSections": {
    "careerObjective": "<improved professional objective or empty string if already good>",
    "skills": ["<improved skill list>"],
    "experience": [{"index": 0, "description": "<improved bullet-style description>"}]
  },
  "grammarNotes": ["<grammar or wording fixes>"]
}

Focus on: career objective clarity, skills relevance, experience impact (action verbs, metrics), project descriptions, grammar, and professional tone.

Resume data:
${JSON.stringify(resume, null, 2)}`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'You are a professional resume analyst. Always respond with valid JSON only.' },
        { role: 'user', content: prompt },
      ],
      temperature: 0.4,
      max_tokens: 2000,
    });

    const content = completion.choices[0]?.message?.content || '';
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return res.json(buildFallbackAnalysis(resume));
    }

    const analysis = JSON.parse(jsonMatch[0]);
    res.json(analysis);
  } catch (error) {
    console.error('Analysis error:', error.message);
    res.status(500).json({
      error: 'Analysis failed',
      message: error.message,
      fallback: buildFallbackAnalysis(req.body?.resume || {}),
    });
  }
}

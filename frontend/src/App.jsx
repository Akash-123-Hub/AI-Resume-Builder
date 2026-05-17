import { useState, useRef } from 'react';
import { initialResume } from './utils/initialState';
import { downloadResumePdf } from './utils/downloadPdf';
import Header from './components/Header';
import ResumeForm from './components/ResumeForm';
import TemplateSelector from './components/TemplateSelector';
import AIAnalysis from './components/AIAnalysis';
import ResumePreview from './components/ResumePreview';
import './App.css';

export default function App() {
  const [resume, setResume] = useState(initialResume);
  const [template, setTemplate] = useState('modern');
  const [analysis, setAnalysis] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const previewRef = useRef(null);

  const handleAnalyze = async () => {
    setAnalyzing(true);
    setAnalysis(null);
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resume }),
      });
      const data = await res.json();
      if (data.fallback) setAnalysis(data.fallback);
      else if (data.error && !data.score) throw new Error(data.message);
      else setAnalysis(data);
    } catch (err) {
      setAnalysis({
        score: 0,
        summary: 'Could not reach the analysis server. Start the backend with npm run dev.',
        suggestions: [],
        grammarNotes: [err.message],
      });
    } finally {
      setAnalyzing(false);
    }
  };

  const applyImprovements = () => {
    if (!analysis?.improvedSections) return;
    const imp = analysis.improvedSections;
    setResume((prev) => {
      const next = { ...prev, personal: { ...prev.personal } };
      if (imp.careerObjective) {
        next.personal.careerObjective = imp.careerObjective;
      }
      if (imp.skills?.length) {
        next.skills = imp.skills;
      }
      if (imp.experience?.length) {
        next.experience = prev.experience.map((exp, i) => {
          const improved = imp.experience.find((e) => e.index === i);
          return improved ? { ...exp, description: improved.description } : exp;
        });
      }
      return next;
    });
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const name = resume.personal.fullName?.replace(/\s+/g, '_') || 'resume';
      await downloadResumePdf(previewRef.current, `${name}_resume.pdf`);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="app">
      <Header />
      <main className="main-layout">
        <section className="editor-panel">
          <TemplateSelector selected={template} onSelect={setTemplate} />
          <ResumeForm resume={resume} setResume={setResume} />
          <div className="action-bar">
            <button type="button" className="btn btn-primary" onClick={handleAnalyze} disabled={analyzing}>
              {analyzing ? 'Analyzing…' : 'AI Resume Analysis'}
            </button>
            <button type="button" className="btn btn-accent" onClick={handleDownload} disabled={downloading}>
              {downloading ? 'Generating PDF…' : 'Download Resume'}
            </button>
          </div>
          {analysis && (
            <AIAnalysis
              analysis={analysis}
              onApply={applyImprovements}
              hasImprovements={Boolean(analysis.improvedSections?.careerObjective || analysis.improvedSections?.skills?.length)}
            />
          )}
        </section>
        <section className="preview-panel">
          <div className="preview-header">
            <h2>Live Preview</h2>
            <span className="preview-badge">Updates in real time</span>
          </div>
          <ResumePreview ref={previewRef} resume={resume} template={template} />
        </section>
      </main>
    </div>
  );
}

export default function AIAnalysis({ analysis, onApply, hasImprovements }) {
  const scoreColor =
    analysis.score >= 80 ? 'score-high' : analysis.score >= 60 ? 'score-mid' : 'score-low';

  return (
    <div className="ai-analysis">
      <div className="analysis-header">
        <h3>AI Analysis Results</h3>
        <div className={`score-ring ${scoreColor}`}>
          <span className="score-value">{analysis.score ?? '—'}</span>
          <span className="score-label">Score</span>
        </div>
      </div>

      {analysis.summary && <p className="analysis-summary">{analysis.summary}</p>}

      {hasImprovements && (
        <button type="button" className="btn btn-secondary btn-sm" onClick={onApply}>
          Apply AI Improvements
        </button>
      )}

      {analysis.suggestions?.length > 0 && (
        <div className="suggestions-list">
          <h4>Suggestions</h4>
          {analysis.suggestions.map((s, i) => (
            <div key={i} className="suggestion-card">
              <span className="suggestion-section">{s.section}</span>
              <p className="suggestion-issue">{s.issue}</p>
              <p className="suggestion-fix">{s.suggestion}</p>
            </div>
          ))}
        </div>
      )}

      {analysis.grammarNotes?.length > 0 && (
        <div className="grammar-notes">
          <h4>Grammar & Wording</h4>
          <ul>
            {analysis.grammarNotes.map((note, i) => (
              <li key={i}>{note}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

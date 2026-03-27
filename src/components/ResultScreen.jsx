import { dimensionLabels } from '../data/profiles.js';

function ResultScreen({ result, onRestart }) {
  const { type, profile, percentages } = result;

  return (
    <section className="result-layout">
      <article className="result-spotlight">
        <p className="eyebrow">Your result</p>
        <div className="type-pill">{type}</div>
        <h2>{profile.title}</h2>
        <p className="result-summary">{profile.summary}</p>
        <div className="result-actions">
          <button className="primary-button" onClick={onRestart}>
            Retake quiz
          </button>
        </div>
      </article>

      <article className="result-panel">
        <h3>Strengths</h3>
        <ul className="detail-list">
          {profile.strengths.map((strength) => (
            <li key={strength}>{strength}</li>
          ))}
        </ul>
      </article>

      <article className="result-panel">
        <h3>Growth reminder</h3>
        <p>{profile.growthTip}</p>
      </article>

      <article className="result-panel result-panel-wide">
        <h3>Dimension snapshot</h3>
        <div className="metric-list">
          {Object.entries(percentages).map(([dimension, values]) => (
            <div className="metric-item" key={dimension}>
              <div className="metric-labels">
                <span>{dimensionLabels[dimension][0]}</span>
                <strong>{values.leadingLabel}</strong>
                <span>{dimensionLabels[dimension][1]}</span>
              </div>
              <div className="metric-bar">
                <div className="metric-bar-fill" style={{ width: `${values.leadingPercent}%` }} />
              </div>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}

export default ResultScreen;

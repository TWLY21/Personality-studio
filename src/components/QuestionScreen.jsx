import { answerScale } from '../data/questions.js';

function QuestionScreen({ question, questionIndex, totalQuestions, onAnswer }) {
  const progress = Math.round(((questionIndex + 1) / totalQuestions) * 100);

  return (
    <section className="quiz-card">
      <div className="progress-row">
        <p className="eyebrow">Question {questionIndex + 1}</p>
        <span>{progress}% complete</span>
      </div>
      <div className="progress-track" aria-hidden="true">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <h2>{question.prompt}</h2>
      <div className="answer-grid">
        {answerScale.map((choice) => (
          <button
            key={choice.label}
            className="answer-button"
            onClick={() => onAnswer(question, choice.weight)}
          >
            {choice.label}
          </button>
        ))}
      </div>
    </section>
  );
}

export default QuestionScreen;

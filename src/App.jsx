import { useMemo, useState } from 'react';
import IntroScreen from './components/IntroScreen.jsx';
import QuestionScreen from './components/QuestionScreen.jsx';
import ResultScreen from './components/ResultScreen.jsx';
import { questions } from './data/questions.js';
import { profileContent } from './data/profiles.js';

const initialScores = {
  E: 0,
  I: 0,
  S: 0,
  N: 0,
  T: 0,
  F: 0,
  J: 0,
  P: 0,
};

function clampPercent(value) {
  return Math.max(0, Math.min(100, value));
}

function getLeadingLetter(first, second, scores) {
  return scores[first] >= scores[second] ? first : second;
}

function buildType(scores) {
  return [
    getLeadingLetter('E', 'I', scores),
    getLeadingLetter('S', 'N', scores),
    getLeadingLetter('T', 'F', scores),
    getLeadingLetter('J', 'P', scores),
  ].join('');
}

function buildPercentages(scores) {
  const pairs = {
    EI: ['E', 'I'],
    SN: ['S', 'N'],
    TF: ['T', 'F'],
    JP: ['J', 'P'],
  };

  return Object.fromEntries(
    Object.entries(pairs).map(([key, [first, second]]) => {
      const total = scores[first] + scores[second];
      const leadingLabel = scores[first] >= scores[second] ? first : second;
      const leadingValue = Math.max(scores[first], scores[second]);
      const leadingPercent = total === 0 ? 50 : clampPercent(Math.round((leadingValue / total) * 100));

      return [
        key,
        {
          leadingLabel,
          leadingPercent,
        },
      ];
    })
  );
}

function App() {
  const [step, setStep] = useState('intro');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [scores, setScores] = useState(initialScores);

  const currentQuestion = questions[currentIndex];

  const result = useMemo(() => {
    if (step !== 'result') {
      return null;
    }

    const type = buildType(scores);
    return {
      type,
      profile: profileContent[type],
      percentages: buildPercentages(scores),
    };
  }, [scores, step]);

  const handleStart = () => {
    setScores(initialScores);
    setCurrentIndex(0);
    setStep('quiz');
  };

  const handleAnswer = (question, weight) => {
    setScores((previous) => {
      const next = { ...previous };

      if (weight > 0) {
        next[question.positive] += weight;
      } else if (weight < 0) {
        next[question.negative] += Math.abs(weight);
      }

      return next;
    });

    if (currentIndex === questions.length - 1) {
      setStep('result');
      return;
    }

    setCurrentIndex((value) => value + 1);
  };

  const handleRestart = () => {
    setScores(initialScores);
    setCurrentIndex(0);
    setStep('intro');
  };

  return (
    <main className="app-shell">
      <div className="background-orb orb-one" />
      <div className="background-orb orb-two" />
      <div className="background-grid" />
      <div className="content-frame">
        {step === 'intro' && <IntroScreen onStart={handleStart} />}
        {step === 'quiz' && (
          <QuestionScreen
            question={currentQuestion}
            questionIndex={currentIndex}
            totalQuestions={questions.length}
            onAnswer={handleAnswer}
          />
        )}
        {step === 'result' && result && <ResultScreen result={result} onRestart={handleRestart} />}
      </div>
    </main>
  );
}

export default App;

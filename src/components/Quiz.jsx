// Quiz.jsx
import { useState } from "react";
import Question from "./Question";
import Result from "./Result";
import questions from "./questions";

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  // Função para quando o usuário responde
  const handleAnswer = (isCorrect) => {
    if (isCorrect) setScore(score + 1);

    const next = current + 1;
    if (next < questions.length) {
      setCurrent(next);
    } else {
      setShowResult(true);
    }
  };

  // Função para reiniciar o quiz
  const handleRestart = () => {
    setScore(0);
    setCurrent(0);
    setShowResult(false);
  };

  return (
    <div>
      {showResult ? (
        <Result score={score} total={questions.length} onRestart={handleRestart} />
      ) : (
        <Question
          data={questions[current]}
          onAnswer={handleAnswer}
          number={current + 1}
          total={questions.length}
        />
      )}
    </div>
  );
}

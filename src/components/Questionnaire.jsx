
import { lazy, Suspense } from "react";

import QuizIntroduction from "./QuizIntroduction";

import { useQuestionnaire }
  from "../hooks/useQuestionnaire";

const ActiveQuiz = lazy(() => import("./ActiveQuiz"));
const QuizResults = lazy(() => import("./QuizResults"));

function Questionnaire({ api }) {
  const {
    questions,
    answers,
    currentQuestionIndex,
    loading,
    error,
    submitted,
    score,
    started,

    startQuiz,
    updateAnswer,
    goToNextQuestion,
    goToPreviousQuestion,
    goToQuestion,
    submitAnswers
  } = useQuestionnaire(api);

  if (loading) {
    return <p>Loading quiz questions...</p>;
  }

  if (error) {
    return <p role="alert">Error: {error}</p>;
  }

  if (questions.length === 0) {
    return <p>No questions available.</p>;
  }

  // Results page
  if (submitted) {
    return (
      <Suspense fallback={<p>Loading results...</p>}>
        <QuizResults
          score={score}
          total={questions.length}
          questions={questions}
          answers={answers}
        />
      </Suspense>
    );
  }

  // Introduction page
  if (!started) {
    return (
      <QuizIntroduction
        totalQuestions={questions.length}
        onStart={startQuiz}
      />
    );
  }

  return (
    <Suspense fallback={<p>Loading quiz...</p>}>
      <ActiveQuiz
        questions={questions}
        answers={answers}
        currentQuestionIndex={currentQuestionIndex}
        onAnswer={updateAnswer}
        onPrevious={goToPreviousQuestion}
        onNext={goToNextQuestion}
        onGoToQuestion={goToQuestion}
        onSubmit={submitAnswers}
      />
    </Suspense>
  );
}

export default Questionnaire;

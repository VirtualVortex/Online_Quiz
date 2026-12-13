
import QuestionRenderer from "./QuestionRenderer";
import QuizNavigation from "./QuizNavigation";
import ProgressBar from "./ProgressBar";
import QuizResults from "./QuizResults";
import QuizIntroduction from "./QuizIntroduction";

import { useQuestionnaire }
  from "../hooks/useQuestionnaire";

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
      <QuizResults
        score={score}
        total={questions.length}
      />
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

  // Active quiz
  const currentQuestion =
    questions[currentQuestionIndex];

  return (
    <div className="questionnaire">
      <h1>Online Trivia Quiz</h1>

      <ProgressBar
        currentQuestionIndex={currentQuestionIndex}
        totalQuestions={questions.length}
      />

      <div className="question-container">
        <QuestionRenderer
          question={currentQuestion}
          value={answers[currentQuestion.id] ?? ""}
          onChange={(value) =>
            updateAnswer(currentQuestion.id, value)
          }
        />
      </div>

      <QuizNavigation
        currentQuestionIndex={currentQuestionIndex}
        totalQuestions={questions.length}
        onPrevious={goToPreviousQuestion}
        onNext={goToNextQuestion}
        onGoToQuestion={goToQuestion}
        isAnswered={(index) =>
          answers[questions[index].id] !== undefined
        }
        onSubmit={submitAnswers}
      />
    </div>
  );
}

export default Questionnaire;

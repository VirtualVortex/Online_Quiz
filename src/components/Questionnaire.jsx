import QuestionRenderer from "./QuestionRenderer";
import QuizNavigation from "./QuizNavigation";
import ProgressBar from "./ProgressBar";
import QuizResults from "./QuizResults";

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

  if (submitted) {
    return (
      <QuizResults
        score={score}
        total={questions.length}
      />
    );
  }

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

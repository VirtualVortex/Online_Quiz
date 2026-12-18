import QuestionRenderer from "./QuestionRenderer";
import QuizNavigation from "./QuizNavigation";
import ProgressBar from "./ProgressBar";

function ActiveQuiz({
  questions,
  answers,
  currentQuestionIndex,
  onAnswer,
  onPrevious,
  onNext,
  onGoToQuestion,
  onSubmit
}) {
  const currentQuestion = questions[currentQuestionIndex];
  const allAnswered = questions.every(
    (question) => answers[question.id] !== undefined
  );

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
            onAnswer(currentQuestion.id, value)
          }
        />
      </div>

      <QuizNavigation
        currentQuestionIndex={currentQuestionIndex}
        totalQuestions={questions.length}
        onPrevious={onPrevious}
        onNext={onNext}
        onGoToQuestion={onGoToQuestion}
        isAnswered={(index) =>
          answers[questions[index].id] !== undefined
        }
        allAnswered={allAnswered}
        onSubmit={onSubmit}
      />
    </div>
  );
}

export default ActiveQuiz;

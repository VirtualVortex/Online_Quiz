function QuizNavigation({
  currentQuestionIndex,
  totalQuestions,
  onPrevious,
  onNext,
  onGoToQuestion,
  isAnswered,
  allAnswered,
  onSubmit
}) {
  const isFirstQuestion =
    currentQuestionIndex === 0;

  const isLastQuestion =
    currentQuestionIndex === totalQuestions - 1;

  return (
    <div className="quiz-navigation">
      <button
        type="button"
        onClick={onPrevious}
        disabled={isFirstQuestion}
      >
        Previous
      </button>

      <div className="question-numbers">
        {Array.from(
          { length: totalQuestions },
          (_, index) => (
            <button
              key={index}
              type="button"
              className={[
                "question-number",
                index === currentQuestionIndex
                  ? "active"
                  : "",
                isAnswered(index)
                  ? "answered"
                  : ""
              ].join(" ")}
              onClick={() => onGoToQuestion(index)}
              aria-label={`Go to question ${index + 1}`}
              aria-current={
                index === currentQuestionIndex
                  ? "step"
                  : undefined
              }
            >
              {index + 1}
            </button>
          )
        )}
      </div>

      <div className="navigation-action">
        {isLastQuestion && allAnswered ? (
          <button
            type="button"
            onClick={onSubmit}
            className="submit-button"
          >
            Submit Quiz
          </button>
        ) : !isLastQuestion ? (
          <button
            type="button"
            onClick={onNext}
          >
            Next
          </button>
        ) : null}
      </div>
    </div>
  );
}

export default QuizNavigation;

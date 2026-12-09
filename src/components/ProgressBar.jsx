function ProgressBar({
  currentQuestionIndex,
  totalQuestions
}) {
  const progress =
    ((currentQuestionIndex + 1) / totalQuestions) * 100;

  return (
    <div className="progress-container">
      <div className="progress-info">
        <span>
          Question {currentQuestionIndex + 1}
          {" "}of{" "}
          {totalQuestions}
        </span>

        <span>{Math.round(progress)}%</span>
      </div>

      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;

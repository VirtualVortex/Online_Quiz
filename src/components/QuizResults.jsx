
function QuizResults({ score, total }) {
  const percentage = Math.round(
    (score / total) * 100
  );

  return (
    <div className="results">
      <h1>Quiz Completed!</h1>

      <h2>
        Your score: {score} / {total}
      </h2>

      <p>You achieved {percentage}%</p>

      {percentage >= 70 ? (
        <p>Well done! Great result!</p>
      ) : (
        <p>Keep practising!</p>
      )}
    </div>
  );
}

export default QuizResults;

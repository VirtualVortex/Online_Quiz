function QuizResults({ score, total, questions, answers }) {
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

      <h2>Answer review</h2>
      <ol className="answer-review">
        {questions.map((question) => {
          const chosenAnswer = answers[question.id];
          const isCorrect = chosenAnswer === question.correctAnswer;

          return (
            <li key={question.id}>
              <h3>{question.question}</h3>
              <p>Your answer: {chosenAnswer ?? "Not answered"}</p>
              {!isCorrect && (
                <p>Correct answer: {question.correctAnswer}</p>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default QuizResults;

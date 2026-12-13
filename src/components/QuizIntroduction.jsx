
function QuizIntroduction({ onStart, totalQuestions }) {
  return (
    <div className="quiz-introduction">
      <h1>Welcome to the Online Trivia Quiz</h1>

      <p>
        Test your knowledge with our online trivia quiz.
        Answer a series of multiple-choice questions
        and see how well you perform.
      </p>

      <h2>Quiz Rules</h2>

      <ul>
        <li>
          The quiz contains {totalQuestions} questions.
        </li>

        <li>
          Each question has one correct answer.
        </li>

        <li>
          You can only view one question at a time.
        </li>

        <li>
          Use the Previous and Next buttons to
          navigate between questions.
        </li>

        <li>
          You can use the numbered buttons to jump
          directly to a question.
        </li>

        <li>
          Your answers will be saved as you progress
          through the quiz.
        </li>

        <li>
          Each correct answer is worth one point.
        </li>

        <li>
          Your final score will be displayed after
          submitting the quiz.
        </li>
      </ul>

      <h2>Quiz Information</h2>

      <div className="quiz-info">
        <p>
          <strong>Number of Questions:</strong>{" "}
          {totalQuestions}
        </p>

        <p>
          <strong>Scoring:</strong> 1 point per correct answer
        </p>

        <p>
          <strong>Question Type:</strong> Multiple Choice
        </p>
      </div>

      <button
        type="button"
        className="start-button"
        onClick={onStart}
      >
        Start Quiz
      </button>
    </div>
  );
}

export default QuizIntroduction;

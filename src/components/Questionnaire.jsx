
import QuestionRenderer from "./QuestionRenderer";
import QuizResults from "./QuizResults";

import { useQuestionnaire }
  from "../hooks/useQuestionnaire";

function Questionnaire({ api }) {
  const {
    questions,
    answers,
    loading,
    error,
    submitted,
    score,
    updateAnswer,
    submitAnswers
  } = useQuestionnaire(api);

  if (loading) {
    return <p>Loading quiz questions...</p>;
  }

  if (error) {
    return <p role="alert">Error: {error}</p>;
  }

  if (submitted) {
    return (
      <QuizResults
        score={score}
        total={questions.length}
      />
    );
  }

  return (
    <div className="questionnaire">
      <h1>Online Trivia Quiz</h1>

      <p>
        Answer all {questions.length} questions.
      </p>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          submitAnswers();
        }}
      >
        {questions.map((question) => (
          <QuestionRenderer
            key={question.id}
            question={question}
            value={answers[question.id] ?? ""}
            onChange={(value) =>
              updateAnswer(question.id, value)
            }
          />
        ))}

        <button type="submit">
          Submit Quiz
        </button>
      </form>
    </div>
  );
}

export default Questionnaire;

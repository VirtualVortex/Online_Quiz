
import MultipleChoiceQuestion
  from "./MultipleChoiceQuestion";

const questionTypes = {
  "multiple-choice": MultipleChoiceQuestion
};

function QuestionRenderer({
  question,
  value,
  onChange
}) {
  const Component = questionTypes[question.type];

  if (!Component) {
    return <p>Unsupported question type</p>;
  }

  return (
    <Component
      question={question}
      value={value}
      onChange={onChange}
    />
  );
}

export default QuestionRenderer;

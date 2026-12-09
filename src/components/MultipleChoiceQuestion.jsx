function MultipleChoiceQuestion({
  question,
  value,
  onChange
}) {
  return (
    <fieldset className="question">
      <legend className="question legend">{question.question}</legend>

      <p className="metadata">
        {question.category} | {question.difficulty}
      </p>

      {question.options.map((option) => (
        <label key={option}>
          <input
            type="radio"
            name={`question-${question.id}`}
            value={option}
            checked={value === option}
            onChange={() => onChange(option)}
            required
          />

          {option}
        </label>
      ))}
    </fieldset>
  );
}

export default MultipleChoiceQuestion;

import { useState, useEffect } from "react";

export function useQuestionnaire(api) {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [currentQuestionIndex, setCurrentQuestionIndex] =
    useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadQuestions() {
      try {
        const data = await api.getQuestions();

        if (active) {
          setQuestions(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadQuestions();

    return () => {
      active = false;
    };
  }, [api]);

  function updateAnswer(questionId, value) {
    setAnswers((previous) => ({
      ...previous,
      [questionId]: value
    }));
  }

  function goToNextQuestion() {
    setCurrentQuestionIndex((index) =>
      Math.min(index + 1, questions.length - 1)
    );
  }

  function goToPreviousQuestion() {
    setCurrentQuestionIndex((index) =>
      Math.max(index - 1, 0)
    );
  }

  function goToQuestion(index) {
    if (index >= 0 && index < questions.length) {
      setCurrentQuestionIndex(index);
    }
  }

  function submitAnswers() {
    const calculatedScore = questions.reduce(
      (total, question) => {
        return total +
          (answers[question.id] === question.correctAnswer
            ? 1
            : 0);
      },
      0
    );

    setScore(calculatedScore);
    setSubmitted(true);
  }

  return {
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
  };
}

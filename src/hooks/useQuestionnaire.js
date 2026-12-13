import { useState, useEffect } from "react";

// This custom hook manages the state and logic for a questionnaire, including fetching questions, tracking answers, and calculating scores.
export function useQuestionnaire(api) {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [currentQuestionIndex, setCurrentQuestionIndex] =
    useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [started, setStarted] = useState(false);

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

  // Updates the answer for a specific question in the answers state
  function updateAnswer(questionId, value) {
    setAnswers((previous) => ({
      ...previous,
      [questionId]: value
    }));
  }

  function startQuiz() {
  setStarted(true);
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

  // Calculates the score based on the user's answers and marks the questionnaire as submitted.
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
    started,

    startQuiz,
    updateAnswer,
    goToNextQuestion,
    goToPreviousQuestion,
    goToQuestion,
    submitAnswers
  };
}

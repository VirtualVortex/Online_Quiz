
import { IQuestionnaireApi } from "./IQuestionnaireApi";
import { decode } from "he";

const API_URL =
  "https://opentdb.com/api.php?amount=10";

export class QuestionnaireApi extends IQuestionnaireApi {
  getQuestions() {
    if (!this.questionsPromise) {
      this.questionsPromise = this.fetchQuestions().catch((error) => {
        this.questionsPromise = null;
        throw error;
      });
    }

    return this.questionsPromise;
  }

  async fetchQuestions() {
    const response = await fetch(API_URL);

    if (response.ok == false) {
      if (response.status === 429) {
        throw new Error(
          "Open Trivia DB rate limit reached. Wait a few seconds, then try again."
        );
      }

      throw new Error(`Response status: ${response.status}`);
    }

    const data = await response.json();

    if (data.response_code !== 0) {
      throw new Error(
        "OpenTDB could not return questions"
      );
    }

    return data.results.map((item, index) => {
      const options = [
        ...item.incorrect_answers,
        item.correct_answer
      ]
        .map(decode)
        .sort(() => Math.random() - 0.5);

      return {
        id: index + 1,
        type: "multiple-choice",
        question: decode(item.question),
        options,
        correctAnswer: decode(item.correct_answer),
        category: decode(item.category),
        difficulty: item.difficulty
      };
    });
  }
}

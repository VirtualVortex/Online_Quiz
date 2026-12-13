import { IQuestionnaireApi } from "./IQuestionnaireApi";
import { decode } from "he";

const API_URL =
  "https://opentdb.com/api.php?amount=10&category=22&type=multiple";

// This class implements the IQuestionnaireApi interface and provides methods to fetch quiz questions from the API.
export class QuestionnaireApi extends IQuestionnaireApi {

  // Caches the promise of the questions to avoid multiple fetches.
  getQuestions() {
    if (!this.questionsPromise) {
      this.questionsPromise = this.fetchQuestions().catch((error) => {
        this.questionsPromise = null;
        throw error;
      });
    }

    return this.questionsPromise;
  }

  // Fetches questions from the Open Trivia Database API and processes them into a usable format
  async fetchQuestions() {
    const response = await fetch(API_URL);

    // Check if the response is not OK and handle errors accordingly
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

    // Process the results to create an array of question objects with necessary properties
    return data.results.map((item, index) => {
      
      // Combine incorrect and correct answers, decode them, and sort them for display
      const options = [
        ...item.incorrect_answers,
        item.correct_answer
      ]
        .map(decode)
        .sort(); //() => Math.random() - 0.5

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

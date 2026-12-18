// @vitest-environment jsdom

import {
  act,
  cleanup,
  fireEvent,
  render,
  screen
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import Questionnaire from "../../components/Questionnaire";

const questions = [
  {
    id: 1,
    type: "multiple-choice",
    question: "Which planet do we live on?",
    options: ["Earth", "Mars"],
    correctAnswer: "Earth",
    category: "Science",
    difficulty: "easy"
  }
];

afterEach(cleanup);

describe("Questionnaire", () => {
  it("shows loading while fetching questions, then displays the introduction", async () => {
    let resolveQuestions;
    const api = {
      getQuestions: vi.fn(
        () =>
          new Promise((resolve) => {
            resolveQuestions = resolve;
          })
      )
    };

    render(<Questionnaire api={api} />);

    expect(screen.getByText("Loading quiz questions...")).toBeTruthy();
    expect(api.getQuestions).toHaveBeenCalledOnce();

    await act(async () => {
      resolveQuestions(questions);
    });

    expect(
      await screen.findByRole("heading", {
        name: "Welcome to the Online Trivia Quiz"
      })
    ).toBeTruthy();
    expect(
      screen.getByText("Number of Questions:").parentElement.textContent
    ).toBe("Number of Questions: 1");
  });

  it("displays API errors", async () => {
    const api = {
      getQuestions: vi.fn().mockRejectedValue(new Error("Service unavailable"))
    };

    render(<Questionnaire api={api} />);

    expect((await screen.findByRole("alert")).textContent).toBe(
      "Error: Service unavailable"
    );
  });

  it("displays an empty state when no questions are returned", async () => {
    const api = {
      getQuestions: vi.fn().mockResolvedValue([])
    };

    render(<Questionnaire api={api} />);

    expect(
      await screen.findByText("No questions available.")
    ).toBeTruthy();
  });

  it("starts the quiz, records an answer, and displays the score", async () => {
    const api = {
      getQuestions: vi.fn().mockResolvedValue(questions)
    };

    render(<Questionnaire api={api} />);

    fireEvent.click(await screen.findByRole("button", { name: "Start Quiz" }));
    fireEvent.click(await screen.findByRole("radio", { name: "Earth" }));
    fireEvent.click(
      await screen.findByRole("button", { name: "Submit Quiz" })
    );

    expect(
      await screen.findByRole("heading", { name: "Quiz Completed!" })
    ).toBeTruthy();
    expect(screen.getByText("Your score: 1 / 1")).toBeTruthy();
    expect(screen.getByText("You achieved 100%")).toBeTruthy();
    expect(screen.getByText("Your answer: Earth")).toBeTruthy();
    expect(screen.queryByText("Correct answer: Earth")).toBeNull();
  });

  it("shows the chosen and correct answers for an incorrect response", async () => {
    const api = {
      getQuestions: vi.fn().mockResolvedValue(questions)
    };

    render(<Questionnaire api={api} />);

    fireEvent.click(await screen.findByRole("button", { name: "Start Quiz" }));
    fireEvent.click(await screen.findByRole("radio", { name: "Mars" }));
    fireEvent.click(
      await screen.findByRole("button", { name: "Submit Quiz" })
    );

    expect(
      await screen.findByRole("heading", { name: "Quiz Completed!" })
    ).toBeTruthy();
    expect(screen.getByText("Your score: 0 / 1")).toBeTruthy();
    expect(screen.getByText("Your answer: Mars")).toBeTruthy();
    expect(screen.getByText("Correct answer: Earth")).toBeTruthy();
  });
});

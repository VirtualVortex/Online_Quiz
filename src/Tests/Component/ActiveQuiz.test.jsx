// @vitest-environment jsdom

import {
  cleanup,
  fireEvent,
  render,
  screen
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import ActiveQuiz from "../../components/ActiveQuiz";

const questions = [
  {
    id: 1,
    type: "multiple-choice",
    question: "Which city is the capital of France?",
    options: ["Paris", "Rome"],
    category: "Geography",
    difficulty: "easy"
  },
  {
    id: 2,
    type: "multiple-choice",
    question: "Which city is the capital of Italy?",
    options: ["Madrid", "Rome"],
    category: "Geography",
    difficulty: "easy"
  }
];

afterEach(cleanup);

function createProps(overrides = {}) {
  return {
    questions,
    answers: { 1: "Paris" },
    currentQuestionIndex: 0,
    onAnswer: vi.fn(),
    onPrevious: vi.fn(),
    onNext: vi.fn(),
    onGoToQuestion: vi.fn(),
    onSubmit: vi.fn(),
    ...overrides
  };
}

describe("ActiveQuiz", () => {
  it("renders the current question and selected answer", () => {
    render(<ActiveQuiz {...createProps()} />);

    expect(
      screen.getByRole("heading", { name: "Online Trivia Quiz" })
    ).toBeTruthy();

    expect(
      screen.getByText("Which city is the capital of France?")
    ).toBeTruthy();

    expect(screen.getByRole("radio", { name: "Paris" }).checked).toBe(true);
    
    expect(screen.getByRole("radio", { name: "Rome" }).checked).toBe(false);
  });

  it("sends the selected answer with the current question ID", () => {
    const props = createProps({ answers: {} });
    render(<ActiveQuiz {...props} />);

    fireEvent.click(screen.getByRole("radio", { name: "Rome" }));

    expect(props.onAnswer).toHaveBeenCalledWith(1, "Rome");
  });

  it("disables previous on the first question and reports navigation actions", () => {
    const props = createProps();
    render(<ActiveQuiz {...props} />);

    expect(screen.getByRole("button", { name: "Previous" }).disabled).toBe(true);
    expect(
      screen.getByRole("button", { name: "Go to question 1" })
        .classList.contains("answered")
    ).toBe(true);
    expect(
      screen.getByRole("button", { name: "Go to question 1" })
        .getAttribute("aria-current")
    ).toBe("step");

    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Go to question 2" })
    );

    expect(props.onNext).toHaveBeenCalledOnce();
    expect(props.onGoToQuestion).toHaveBeenCalledWith(1);
  });

  it("hides submission on the last question until every question is answered", () => {
    const props = createProps({ currentQuestionIndex: 1 });
    render(<ActiveQuiz {...props} />);

    expect(screen.getByRole("button", { name: "Previous" }).disabled).toBe(false);
    expect(screen.queryByRole("button", { name: "Next" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Submit Quiz" })).toBeNull();
  });

  it("shows submission on the last question when every question is answered", () => {
    const props = createProps({
      answers: { 1: "Paris", 2: "Rome" },
      currentQuestionIndex: 1
    });
    render(<ActiveQuiz {...props} />);

    expect(screen.getByRole("button", { name: "Previous" }).disabled).toBe(false);
    expect(screen.queryByRole("button", { name: "Next" })).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Submit Quiz" }));

    expect(props.onSubmit).toHaveBeenCalledOnce();
  });
});

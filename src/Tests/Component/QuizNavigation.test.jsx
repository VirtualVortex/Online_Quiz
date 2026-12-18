// @vitest-environment jsdom

import {
  cleanup,
  fireEvent,
  render,
  screen
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import QuizNavigation from "../../components/QuizNavigation";

afterEach(cleanup);

function createProps(overrides = {}) {
  return {
    currentQuestionIndex: 0,
    totalQuestions: 3,
    onPrevious: vi.fn(),
    onNext: vi.fn(),
    onGoToQuestion: vi.fn(),
    isAnswered: vi.fn((index) => index === 1),
    allAnswered: true,
    onSubmit: vi.fn(),
    ...overrides
  };
}

describe("QuizNavigation", () => {
  it("renders question numbers and marks the active and answered questions", () => {
    render(<QuizNavigation {...createProps()} />);

    expect(
      screen.getByRole("button", { name: "Go to question 1" })
        .getAttribute("aria-current")
    ).toBe("step");
    expect(
      screen.getByRole("button", { name: "Go to question 1" })
        .classList.contains("active")
    ).toBe(true);
    expect(
      screen.getByRole("button", { name: "Go to question 2" })
        .classList.contains("answered")
    ).toBe(true);
  });

  it("disables Previous on the first question and calls navigation handlers", () => {
    const props = createProps();
    render(<QuizNavigation {...props} />);

    expect(screen.getByRole("button", { name: "Previous" }).disabled).toBe(true);

    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Go to question 3" })
    );

    expect(props.onNext).toHaveBeenCalledOnce();
    expect(props.onGoToQuestion).toHaveBeenCalledWith(2);
  });

  it("calls Previous when it is enabled", () => {
    const props = createProps({ currentQuestionIndex: 1 });
    render(<QuizNavigation {...props} />);

    const previousButton = screen.getByRole("button", { name: "Previous" });
    expect(previousButton.disabled).toBe(false);

    fireEvent.click(previousButton);

    expect(props.onPrevious).toHaveBeenCalledOnce();
  });

  it("shows Submit Quiz on the last question and calls the submit handler", () => {
    const props = createProps({ currentQuestionIndex: 2 });
    render(<QuizNavigation {...props} />);

    expect(screen.queryByRole("button", { name: "Next" })).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Submit Quiz" }));

    expect(props.onSubmit).toHaveBeenCalledOnce();
  });

  it("hides Submit Quiz on the last question when answers are incomplete", () => {
    const props = createProps({
      currentQuestionIndex: 2,
      allAnswered: false
    });
    render(<QuizNavigation {...props} />);

    expect(screen.queryByRole("button", { name: "Submit Quiz" })).toBeNull();
  });
});

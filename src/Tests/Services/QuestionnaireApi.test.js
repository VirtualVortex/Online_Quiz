import { afterEach, describe, expect, it, vi } from "vitest";

import { QuestionnaireApi } from "../../services/QuestionnaireApi";

const apiUrl =
  "https://opentdb.com/api.php?amount=10&category=22&type=multiple";

function createSuccessResponse() {
  return {
    ok: true,
    json: vi.fn().mockResolvedValue({
      response_code: 0,
      results: [
        {
          category: "Science &amp; Nature",
          type: "multiple",
          difficulty: "easy",
          question: "Who&#039;s &quot;A &amp; B&quot;?",
          correct_answer: "A &amp; B",
          incorrect_answers: ["Zebra", "C &lt; D"]
        },
        {
          category: "History",
          type: "multiple",
          difficulty: "medium",
          question: "Second question?",
          correct_answer: "Correct",
          incorrect_answers: ["Wrong"]
        }
      ]
    })
  };
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("QuestionnaireApi", () => {
  it("fetches and normalizes questions, decoding and sorting answers", async () => {
    const response = createSuccessResponse();
    const fetchMock = vi.fn().mockResolvedValue(response);
    vi.stubGlobal("fetch", fetchMock);
    const api = new QuestionnaireApi();

    const questions = await api.getQuestions();

    expect(fetchMock).toHaveBeenCalledExactlyOnceWith(apiUrl);
    expect(response.json).toHaveBeenCalledOnce();
    expect(questions).toEqual([
      {
        id: 1,
        type: "multiple-choice",
        question: "Who's \"A & B\"?",
        options: ["A & B", "C < D", "Zebra"],
        correctAnswer: "A & B",
        category: "Science & Nature",
        difficulty: "easy"
      },
      {
        id: 2,
        type: "multiple-choice",
        question: "Second question?",
        options: ["Correct", "Wrong"],
        correctAnswer: "Correct",
        category: "History",
        difficulty: "medium"
      }
    ]);
  });

  it("shares one in-flight request between callers", async () => {
    const response = createSuccessResponse();
    const fetchMock = vi.fn().mockResolvedValue(response);
    vi.stubGlobal("fetch", fetchMock);
    const api = new QuestionnaireApi();

    const firstRequest = api.getQuestions();
    const secondRequest = api.getQuestions();

    expect(firstRequest).toBe(secondRequest);
    await Promise.all([firstRequest, secondRequest]);
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it("reports rate limiting with a useful error", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 429 })
    );
    const api = new QuestionnaireApi();

    await expect(api.getQuestions()).rejects.toThrow(
      "Open Trivia DB rate limit reached. Wait a few seconds, then try again."
    );
  });

  it("rejects unsuccessful OpenTDB response codes", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue({ response_code: 1 })
      })
    );
    const api = new QuestionnaireApi();

    await expect(api.getQuestions()).rejects.toThrow(
      "OpenTDB could not return questions"
    );
  });

  it("allows retrying after a failed request", async () => {
    const response = createSuccessResponse();
    const fetchMock = vi.fn()
      .mockRejectedValueOnce(new Error("Network unavailable"))
      .mockResolvedValueOnce(response);
    vi.stubGlobal("fetch", fetchMock);
    const api = new QuestionnaireApi();

    await expect(api.getQuestions()).rejects.toThrow("Network unavailable");
    await expect(api.getQuestions()).resolves.toHaveLength(2);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});

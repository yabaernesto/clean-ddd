import { it, expect } from "vitest";

import { AnswerQuestionUseCase } from "./answer-question";

it("create a answer", () => {
  const answerQuestion = new AnswerQuestionUseCase();

  const answer = answerQuestion.execute({
    instructorId: "1",
    questionId: "2",
    content: "Nova resposta",
  });

  expect(answer.content).toEqual("Nova resposta");
});

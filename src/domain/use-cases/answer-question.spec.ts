import { it, expect } from "vitest";

import type { Answer } from "../entities/answer";
import { AnswerQuestionUseCase } from "./answer-question";
import { AnswersRepository } from "../repositories/answers-repository";

const fakeAnswersRepository: AnswersRepository = {
  create: async (answer: Answer): Promise<void> => {
    return;
  },
};

it("create a answer", async () => {
  const answerQuestion = new AnswerQuestionUseCase(fakeAnswersRepository);

  const answer = await answerQuestion.execute({
    instructorId: "1",
    questionId: "2",
    content: "Nova resposta",
  });

  expect(answer.content).toEqual("Nova resposta");
});

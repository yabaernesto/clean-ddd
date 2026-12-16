import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { DeleteAnswerQuestionUseCase } from "./delete-answer-question";
import { makeAnswer } from "../../../../../tests/factories/make-answer";
import { InMemoryAnswersRepository } from "../../../../../tests/repositories/in-memory-answers-repository";

let inMemoryAnswersRepository: InMemoryAnswersRepository;
let sut: DeleteAnswerQuestionUseCase;

describe("Delete Answer", () => {
  beforeEach(() => {
    inMemoryAnswersRepository = new InMemoryAnswersRepository();
    sut = new DeleteAnswerQuestionUseCase(inMemoryAnswersRepository);
  });

  it("should be able to delete a answer", async () => {
    const newAnswer = makeAnswer(
      {
        authorId: new UniqueEntityId("author-01"),
      },
      new UniqueEntityId("answer-1"),
    );

    await inMemoryAnswersRepository.create(newAnswer);

    await sut.execute({
      authorId: "author-01",
      answerId: "answer-1",
    });

    expect(inMemoryAnswersRepository.items).toHaveLength(0);
  });

  it("should not be able to delete a answer from another user", async () => {
    const newAnswer = makeAnswer(
      {
        authorId: new UniqueEntityId("author-01"),
      },
      new UniqueEntityId("answer-1"),
    );

    await inMemoryAnswersRepository.create(newAnswer);

    await expect(() =>
      sut.execute({
        authorId: "author-02",
        answerId: "answer-1",
      }),
    ).rejects.toBeInstanceOf(Error);
  });
});

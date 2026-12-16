import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { FetchAnswerCommentsUseCase } from "./fetch-answer-comments";
import { makeAnswerComments } from "../../../../../tests/factories/make-answer-comments";
import { InMemoryAnswerCommentsRepository } from "../../../../../tests/repositories/in-memory-answer-comments-repository";

let inMemoryAnswerCommentsRepository: InMemoryAnswerCommentsRepository;
let sut: FetchAnswerCommentsUseCase;

describe("Fetch Answer Answer", () => {
  beforeEach(() => {
    inMemoryAnswerCommentsRepository = new InMemoryAnswerCommentsRepository();
    sut = new FetchAnswerCommentsUseCase(inMemoryAnswerCommentsRepository);
  });

  it("should be able to fetch answer answer", async () => {
    await inMemoryAnswerCommentsRepository.create(
      makeAnswerComments({
        answerId: new UniqueEntityId("answer-1"),
      }),
    );

    await inMemoryAnswerCommentsRepository.create(
      makeAnswerComments({
        answerId: new UniqueEntityId("answer-1"),
      }),
    );

    await inMemoryAnswerCommentsRepository.create(
      makeAnswerComments({
        answerId: new UniqueEntityId("answer-1"),
      }),
    );

    const { answerComments } = await sut.execute({
      answerId: "answer-1",
      page: 1,
    });

    expect(answerComments).toHaveLength(3);
  });

  it("should be able to fetch paginated answer answers", async () => {
    for (let i = 1; i <= 22; i++) {
      await inMemoryAnswerCommentsRepository.create(
        makeAnswerComments({
          answerId: new UniqueEntityId("answer-1"),
        }),
      );
    }

    const { answerComments } = await sut.execute({
      answerId: "answer-1",
      page: 2,
    });

    expect(answerComments).toHaveLength(2);
  });
});

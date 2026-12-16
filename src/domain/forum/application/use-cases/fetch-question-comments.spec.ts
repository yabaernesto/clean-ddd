import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { FetchQuestionCommentsUseCase } from "./fetch-question-comments";
import { makeQuestionComments } from "../../../../../tests/factories/make-question-comments";
import { InMemoryQuestionCommentsRepository } from "../../../../../tests/repositories/in-memory-question-comments-repository";

let inMemoryQuestionCommentsRepository: InMemoryQuestionCommentsRepository;
let sut: FetchQuestionCommentsUseCase;

describe("Fetch Question Question", () => {
  beforeEach(() => {
    inMemoryQuestionCommentsRepository =
      new InMemoryQuestionCommentsRepository();
    sut = new FetchQuestionCommentsUseCase(inMemoryQuestionCommentsRepository);
  });

  it("should be able to fetch question question", async () => {
    await inMemoryQuestionCommentsRepository.create(
      makeQuestionComments({
        questionId: new UniqueEntityId("question-1"),
      }),
    );

    await inMemoryQuestionCommentsRepository.create(
      makeQuestionComments({
        questionId: new UniqueEntityId("question-1"),
      }),
    );

    await inMemoryQuestionCommentsRepository.create(
      makeQuestionComments({
        questionId: new UniqueEntityId("question-1"),
      }),
    );

    const { questionComments } = await sut.execute({
      questionId: "question-1",
      page: 1,
    });

    expect(questionComments).toHaveLength(3);
  });

  it("should be able to fetch paginated question questions", async () => {
    for (let i = 1; i <= 22; i++) {
      await inMemoryQuestionCommentsRepository.create(
        makeQuestionComments({
          questionId: new UniqueEntityId("question-1"),
        }),
      );
    }

    const { questionComments } = await sut.execute({
      questionId: "question-1",
      page: 2,
    });

    expect(questionComments).toHaveLength(2);
  });
});

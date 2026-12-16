import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { DeleteAnswerCommentUseCase } from "./delete-answer-comment";
import { makeAnswerComments } from "../../../../../tests/factories/make-answer-comments";
import { InMemoryAnswerCommentsRepository } from "../../../../../tests/repositories/in-memory-answer-comments-repository";

let inMemoryAnswerCommentsRepository: InMemoryAnswerCommentsRepository;
let sut: DeleteAnswerCommentUseCase;

describe("Delete Answer Comment", () => {
  beforeEach(() => {
    inMemoryAnswerCommentsRepository = new InMemoryAnswerCommentsRepository();
    sut = new DeleteAnswerCommentUseCase(inMemoryAnswerCommentsRepository);
  });

  it("should be able to delete a answer comment", async () => {
    const answerComment = makeAnswerComments();

    await inMemoryAnswerCommentsRepository.create(answerComment);

    await sut.execute({
      answerCommentId: answerComment.id.toString(),
      authorId: answerComment.authorId.toString(),
    });

    expect(inMemoryAnswerCommentsRepository.items).toHaveLength(0);
  });

  it("should not be able to delete another user answer comment", async () => {
    const answerComment = makeAnswerComments({
      authorId: new UniqueEntityId("author-01"),
    });

    await inMemoryAnswerCommentsRepository.create(answerComment);

    await expect(() => {
      return sut.execute({
        answerCommentId: answerComment.id.toString(),
        authorId: "author-02",
      });
    }).rejects.toBeInstanceOf(Error);
  });
});

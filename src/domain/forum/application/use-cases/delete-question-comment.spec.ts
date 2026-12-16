import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { DeleteQuestionCommentUseCase } from "./delete-question-comment";
import { makeQuestionComments } from "../../../../../tests/factories/make-question-comments";
import { InMemoryQuestionCommentsRepository } from "../../../../../tests/repositories/in-memory-question-comments-repository";

let inMemoryQuestionCommentsRepository: InMemoryQuestionCommentsRepository;
let sut: DeleteQuestionCommentUseCase;

describe("Delete Question Comment", () => {
  beforeEach(() => {
    inMemoryQuestionCommentsRepository =
      new InMemoryQuestionCommentsRepository();
    sut = new DeleteQuestionCommentUseCase(inMemoryQuestionCommentsRepository);
  });

  it("should be able to delete a question comment", async () => {
    const questionComment = makeQuestionComments();

    await inMemoryQuestionCommentsRepository.create(questionComment);

    await sut.execute({
      questionCommentId: questionComment.id.toString(),
      authorId: questionComment.authorId.toString(),
    });

    expect(inMemoryQuestionCommentsRepository.items).toHaveLength(0);
  });

  it("should not be able to delete another user question comment", async () => {
    const questionComment = makeQuestionComments({
      authorId: new UniqueEntityId("author-01"),
    });

    await inMemoryQuestionCommentsRepository.create(questionComment);

    await expect(() => {
      return sut.execute({
        questionCommentId: questionComment.id.toString(),
        authorId: "author-02",
      });
    }).rejects.toBeInstanceOf(Error);
  });
});

// either (ou um, ou outro)
// Right / Left: é uma convenção da comunidade

// Error
export class Left<L> {
  // readonly: nunca vai ser alterada apos a sua inicialização
  readonly value: L;

  constructor(value: L) {
    this.value = value;
  }
}

// Success
export class Right<R> {
  // readonly: nunca vai ser alterada apos a sua inicialização
  readonly value: R;

  constructor(value: R) {
    this.value = value;
  }
}

export type Either<L, R> = Left<L> | Right<R>;

export const left = <L, R>(value: L): Either<L, R> => {
  return new Left(value);
};

export const right = <L, R>(value: R): Either<L, R> => {
  return new Right(value);
};

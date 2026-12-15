import { expect } from "bun:test";

import { Cause, Effect } from "effect";

import { effectTest } from "../tests/effect-test";
import { runEntryEffect } from "./effect-entry";

// Succeeds with the error that `run` rejects with. A run that resolves fails the test.
const rejection = <A>(run: () => Promise<A>) =>
  Effect.promise(run).pipe(
    Effect.sandbox,
    Effect.flip,
    Effect.map(Cause.squash),
  );

effectTest("resolves with the Effect's value", () =>
  Effect.gen(function* () {
    const value = yield* Effect.promise(() =>
      runEntryEffect(Effect.succeed(42)),
    );
    expect(value).toBe(42);
  }),
);

effectTest("rejects with the typed failure itself", () =>
  Effect.gen(function* () {
    const failure = new Error("GitHub is unavailable");
    const rejected = yield* rejection(() =>
      Effect.fail(failure).pipe(runEntryEffect),
    );
    expect(rejected).toBe(failure);
  }),
);

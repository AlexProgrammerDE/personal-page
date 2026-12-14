import { expect, test } from "bun:test";

import { Context, Effect, Fiber, Layer, Schema } from "effect";
import { TaggedError as taggedErrorClass } from "effect/Schema";
import { TestClock } from "effect/testing";

import { effectTest, runEffectTest } from "./effect-test";

class Greeting extends Context.Service<Greeting, string>()(
  "personal-page/tests/effect-test.test/Greeting",
) {}

class Boom extends taggedErrorClass<Boom, { readonly brand: unique symbol }>()(
  "Boom",
  { message: Schema.String },
) {}

test("runs finalizers after the test body", async () => {
  const events: string[] = [];
  await runEffectTest(() =>
    Effect.acquireRelease(
      Effect.sync(() => events.push("acquire")),
      () => Effect.sync(() => events.push("release")),
    ).pipe(Effect.andThen(Effect.sync(() => events.push("use")))),
  );
  expect(events).toStrictEqual(["acquire", "use", "release"]);
});

test("rejects with the original error and its message", async () => {
  const failure = await runEffectTest(() =>
    Effect.fail(Boom.make({ message: "the light rig is offline" })),
  ).catch((error: unknown) => error);
  expect(failure).toBeInstanceOf(Boom);
  expect(failure).toHaveProperty("message", "the light rig is offline");
});

effectTest(
  "provides the layer and the test clock",
  () =>
    Effect.gen(function* () {
      const fiber = yield* Effect.forkChild(
        Effect.sleep("1 hour").pipe(Effect.andThen(Greeting)),
      );
      yield* TestClock.adjust("1 hour");
      const greeting = yield* Fiber.join(fiber);
      expect(greeting).toBe("hello");
    }),
  { layer: Layer.succeed(Greeting)("hello"), testServices: true },
);

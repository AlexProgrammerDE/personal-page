import { expect, test } from "bun:test";

import { Effect } from "effect";

import { runEntryEffect } from "./effect-entry";

async function rejection(run: Promise<unknown>) {
  try {
    await run;
  } catch (error) {
    return error;
  }
  throw new Error("Expected the entry Effect to reject");
}

test("resolves with the Effect's value", async () => {
  expect(await runEntryEffect(Effect.succeed(42))).toBe(42);
});

test("rejects with the typed failure itself", async () => {
  const failure = new Error("GitHub is unavailable");
  const run = Effect.fail(failure).pipe(runEntryEffect);
  expect(await rejection(run)).toBe(failure);
});

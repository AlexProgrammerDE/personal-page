import { Effect } from "effect";

/**
 * Runs a root Effect for a framework entry point that only accepts a Promise:
 * the Worker fetch handler and TanStack Start server functions. The Promise
 * rejects with the squashed failure, so callers see the typed error or the
 * defect itself, not a fiber wrapper.
 */
export function runEntryEffect<A, E>(program: Effect.Effect<A, E>) {
  // oxlint-disable-next-line eslint/no-restricted-properties -- Worker fetch and TanStack Start server functions must return a Promise; all of them run their Effect here.
  return Effect.runPromise(program);
}

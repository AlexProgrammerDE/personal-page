import assert from "node:assert/strict";
import { test } from "node:test";

import { recoverPreload } from "../src/preload-recovery";

test("only cancel a failed import when reloading, once per tab in ten seconds", () => {
  const values = new Map<string, string>();
  let reloads = 0;
  const browser = {
    navigator: { onLine: false },
    sessionStorage: {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => {
        values.set(key, value);
      },
    },
    location: {
      reload: () => {
        reloads += 1;
      },
    },
  };
  function attempt(now: number) {
    const event = new Event("vite:preloadError", { cancelable: true });
    recoverPreload({ event, browser, now });
    return event.defaultPrevented;
  }
  assert.equal(attempt(20_000), false);
  browser.navigator.onLine = true;
  assert.equal(attempt(20_000), true);
  assert.equal(attempt(21_000), false);
  assert.equal(attempt(31_000), true);
  Object.defineProperty(browser, "sessionStorage", { value: undefined });
  assert.equal(attempt(42_000), false);
  assert.equal(reloads, 2);
});

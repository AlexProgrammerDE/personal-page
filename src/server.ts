import handler from "@tanstack/react-start/server-entry";
import { Effect } from "effect";

const redirects: Record<string, string> = {
  "/discord": "https://discord.gg/X4uV74BTKb",
  "/github": "https://github.com/AlexProgrammerDE",
};

const securityHeaders = [
  ["X-DNS-Prefetch-Control", "on"],
  ["X-XSS-Protection", "0"],
  ["X-Frame-Options", "SAMEORIGIN"],
  ["X-Content-Type-Options", "nosniff"],
  ["X-Accel-Buffering", "no"],
] as const;

const handleRequest = Effect.fn("handleRequest")(function* (request: Request) {
  const url = new URL(request.url);
  const target = redirects[url.pathname.replace(/\/$/u, "")];
  if (target !== undefined && target !== "")
    return Response.redirect(target, 307);
  const original = yield* Effect.promise(() =>
    // The TanStack Start handler may return its Response synchronously.
    Promise.resolve(handler.fetch(request)),
  );
  const response = new Response(original.body, original);
  for (const [key, value] of securityHeaders) response.headers.set(key, value);
  return response;
});

const server = {
  fetch: (request: Request) =>
    // oxlint-disable-next-line eslint/no-restricted-properties -- Cloudflare Worker fetch entry point runs the root request Effect and must return a Promise.
    Effect.runPromise(handleRequest(request)),
};

export default server;

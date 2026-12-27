import { Console, Context, Effect, Schema } from "effect";
import { TaggedError as taggedErrorClass } from "effect/Schema";

import snapshot from "./github-profile.json" with { type: "json" };
import type { Repository, UserData } from "./github-types";

export class GithubConfigError extends taggedErrorClass<
  GithubConfigError,
  { readonly brand: unique symbol }
>()("GithubConfigError", {
  cause: Schema.Unknown,
}) {
  public override get message() {
    return "Could not create the GitHub client";
  }
}

export class GithubRequestError extends taggedErrorClass<
  GithubRequestError,
  { readonly brand: unique symbol }
>()("GithubRequestError", {
  route: Schema.String,
  cause: Schema.Unknown,
}) {
  public override get message() {
    return `GitHub request failed: ${this.route}`;
  }
}

export class GithubResponseError extends taggedErrorClass<
  GithubResponseError,
  { readonly brand: unique symbol }
>()("GithubResponseError", {
  route: Schema.String,
  cause: Schema.Unknown,
}) {
  public override get message() {
    return `Unexpected GitHub response: ${this.route}`;
  }
}

export type GithubError =
  | GithubConfigError
  | GithubRequestError
  | GithubResponseError;

export class GithubClient extends Context.Service<
  GithubClient,
  {
    readonly getUser: (
      username: string,
    ) => Effect.Effect<UserData, GithubError>;
    readonly getRepository: (
      owner: string,
      repo: string,
    ) => Effect.Effect<Repository, GithubError>;
  }
>()("personal-page/lib/github-profile/GithubClient") {}

export const snapshotDiagnostic =
  (route: "user" | "repository") => (error: GithubError) => {
    const cause = error.cause;
    const status =
      typeof cause === "object" && cause !== null && "status" in cause
        ? cause.status
        : undefined;
    return {
      route,
      category: Schema.is(GithubConfigError)(error)
        ? "configuration"
        : Schema.is(GithubRequestError)(error)
          ? "request"
          : "response",
      ...(typeof status === "number" &&
      Number.isInteger(status) &&
      status >= 100 &&
      status <= 599
        ? { status }
        : {}),
    };
  };

// Each lookup falls back to the verified snapshot on its own,
// so one failed request never hides the other refreshed data.
export const loadGithubProfile = Effect.fn("GithubProfile.load")(function* () {
  const github = yield* GithubClient;
  const [userData, repositories] = yield* Effect.all(
    [
      github.getUser("AlexProgrammerDE").pipe(
        Effect.tapError((failure) =>
          Console.warn(
            "GitHub snapshot fallback",
            snapshotDiagnostic("user")(failure),
          ),
        ),
        Effect.orElseSucceed((): UserData => ({
          ...snapshot.userData,
          saved: true,
        })),
      ),
      Effect.forEach(
        snapshot.repositories,
        (repository) => {
          const [owner, repo] = new URL(repository.url).pathname
            .slice(1)
            .split("/");
          if (owner === undefined || repo === undefined) {
            return Effect.succeed<Repository>({ ...repository, saved: true });
          }
          return github.getRepository(owner, repo).pipe(
            Effect.tapError((failure) =>
              Console.warn(
                "GitHub snapshot fallback",
                snapshotDiagnostic("repository")(failure),
              ),
            ),
            Effect.orElseSucceed((): Repository => ({
              ...repository,
              saved: true,
            })),
          );
        },
        { concurrency: "unbounded" },
      ),
    ],
    { concurrency: "unbounded" },
  );
  return { userData, repositories };
});

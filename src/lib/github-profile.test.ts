import { expect, test } from "bun:test";

import { Effect } from "effect";

import { effectTest } from "../tests/effect-test";
import {
  GithubClient,
  snapshotDiagnostic,
  GithubRequestError,
  loadGithubProfile,
} from "./github-profile";
import snapshot from "./github-profile.json" with { type: "json" };
import type { Repository, UserData } from "./github-types";

const unavailable = (route: string) =>
  Effect.fail(
    GithubRequestError.make({
      route,
      cause: new Error("GitHub is unavailable"),
    }),
  );

const loadWith = (client: {
  getUser?: (username: string) => Effect.Effect<UserData, GithubRequestError>;
  getRepository?: (
    owner: string,
    repo: string,
  ) => Effect.Effect<Repository, GithubRequestError>;
}) =>
  loadGithubProfile().pipe(
    Effect.provideService(GithubClient, {
      getUser: client.getUser ?? (() => unavailable("user")),
      getRepository: client.getRepository ?? (() => unavailable("repo")),
    }),
  );

const findRepository = (owner: string, repo: string) => {
  const repository = snapshot.repositories.find(
    (r) => r.url === `https://github.com/${owner}/${repo}`,
  );
  return repository === undefined
    ? expect.unreachable(`${owner}/${repo} is not in the snapshot`)
    : Effect.succeed(repository);
};

effectTest(
  "keeps the verified profile and projects when GitHub is unavailable",
  () =>
    Effect.gen(function* () {
      const result = yield* loadWith({});
      expect(result.userData).toEqual({ ...snapshot.userData, saved: true });
      expect(result.repositories).toEqual(
        snapshot.repositories.map((repo) => ({ ...repo, saved: true })),
      );
    }),
);

effectTest(
  "one unavailable project does not discard other updated projects",
  () =>
    Effect.gen(function* () {
      const userData = { ...snapshot.userData, followers: 1234 };
      const result = yield* loadWith({
        getUser: () => Effect.succeed(userData),
        getRepository: (owner, repo) =>
          findRepository(owner, repo).pipe(
            Effect.flatMap((repository) =>
              repository.name === "SoulFire"
                ? unavailable("repo")
                : Effect.succeed({ ...repository, stars: 1234 }),
            ),
          ),
      });
      expect(result.userData).toEqual(userData);
      expect(
        result.repositories
          .filter((repo) => repo.saved === true)
          .map((repo) => repo.name),
      ).toEqual(["SoulFire"]);
      expect(result.repositories.find((r) => r.name === "SoulFire")).toEqual({
        ...(yield* findRepository("soulfiremc-com", "SoulFire")),
        saved: true,
      });
      expect(
        result.repositories.find((r) => r.name === "PistonPost")?.stars,
      ).toBe(1234);
    }),
);

effectTest("a failed profile lookup still shows refreshed projects", () =>
  Effect.gen(function* () {
    const result = yield* loadWith({
      getRepository: (owner, repo) =>
        findRepository(owner, repo).pipe(
          Effect.map((repository) => ({ ...repository, stars: 5678 })),
        ),
    });
    expect(result.userData).toEqual({ ...snapshot.userData, saved: true });
    expect(result.repositories.every((r) => r.stars === 5678)).toBe(true);
  }),
);

effectTest("asks GitHub for the owner and name of each snapshot project", () =>
  Effect.gen(function* () {
    const requested: string[] = [];
    yield* loadWith({
      getRepository: (owner, repo) => {
        requested.push(`${owner}/${repo}`);
        return unavailable("repo");
      },
    });
    expect(requested.toSorted()).toEqual(
      snapshot.repositories
        .map((r) => new URL(r.url).pathname.slice(1))
        .toSorted(),
    );
  }),
);

test("fallback diagnostics omit request paths and private causes", () => {
  const failure = GithubRequestError.make({
    route: "GET /users/private",
    cause: { status: 403, headers: { authorization: "private" } },
  });
  expect(snapshotDiagnostic("user")(failure)).toEqual({
    route: "user",
    category: "request",
    status: 403,
  });
});

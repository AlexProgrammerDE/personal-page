import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Effect } from "effect";

import { runEntryEffect } from "~/lib/effect-entry";
import { makeGithubClient } from "~/lib/github";
import { GithubClient, loadGithubProfile } from "~/lib/github-profile";
import Profile from "~/pages/profile";

const loadProfile = createServerFn({ method: "GET" }).handler(() =>
  loadGithubProfile().pipe(
    Effect.provideServiceEffect(GithubClient, makeGithubClient),
    runEntryEffect,
  ),
);

export const Route = createFileRoute("/")({
  loader: () => loadProfile(),
  component: Profile,
});

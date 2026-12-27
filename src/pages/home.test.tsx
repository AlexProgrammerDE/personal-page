import { expect, test } from "bun:test";

import { renderToStaticMarkup } from "react-dom/server";

import snapshot from "~/lib/github-profile.json" with { type: "json" };
import type { Repository } from "~/lib/github-types";

import Home from "./home";

test("the first response includes the projects and profile counts without external images", () => {
  const page = renderToStaticMarkup(<Home {...snapshot} />);
  const projects: string[] = [];
  const counts: string[] = [];
  new HTMLRewriter()
    .on("#projects a[href]", {
      element(link) {
        projects.push(link.getAttribute("href") ?? "");
      },
    })
    .on("#stats a", {
      text(chunk) {
        if (chunk.text.trim() !== "") counts.push(chunk.text.trim());
      },
    })
    .transform(page);
  for (const repo of snapshot.repositories)
    expect(projects).toContain(repo.url);
  expect(counts).toContain(String(snapshot.userData.repoCount));
  expect(counts).toContain(String(snapshot.userData.followers));
  expect(page).not.toContain("Saved counts");
  expect(page).not.toContain("Showing saved profile data");
});

test("saved data is identified only where a refresh failed", () => {
  const repositories: Repository[] = structuredClone(snapshot.repositories);
  const project =
    repositories.at(0) ??
    expect.unreachable("No projects in the saved profile");
  project.saved = true;
  const html = renderToStaticMarkup(
    <Home
      userData={{ ...snapshot.userData, saved: true }}
      repositories={repositories}
    />,
  );
  const stale: string[] = [];
  let text = "";
  new HTMLRewriter()
    .on("#projects a", {
      element(link) {
        const name = link.getAttribute("aria-label") ?? "";
        link.onEndTag(() => {
          if (text.includes("Saved counts")) stale.push(name);
          text = "";
        });
      },
      text(chunk) {
        text += chunk.text;
      },
    })
    .transform(html);
  expect(stale).toEqual([project.name]);
  expect(html).toContain("Showing saved profile data");
});

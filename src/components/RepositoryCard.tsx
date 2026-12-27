import { ArchiveIcon, CodeIcon, GitForkIcon, StarIcon } from "lucide-react";

import type { Repository } from "~/lib/github-types";
import { cn } from "~/lib/utils";

function getLanguageColorClass(language: string) {
  switch (language) {
    case "TypeScript": {
      return "text-language-typescript";
    }
    case "JavaScript": {
      return "text-language-javascript";
    }
    case "HTML": {
      return "text-language-html";
    }
    case "CSS": {
      return "text-language-css";
    }
    case "Shell": {
      return "text-language-shell";
    }
    case "Python": {
      return "text-language-python";
    }
    case "Java": {
      return "text-language-java";
    }
    default: {
      return "text-language-other";
    }
  }
}

export default function RepositoryCard({ repo }: { repo: Repository }) {
  return (
    <a
      href={repo.url}
      aria-label={repo.name}
      className="flex h-full min-h-40 flex-col rounded-xl bg-section-dark shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text motion-safe:transition-transform motion-safe:hover:-translate-y-1 motion-safe:active:scale-95"
    >
      <div className="flex flex-row rounded-xl bg-section-darkest px-3 py-1">
        <ArchiveIcon className="my-auto mr-2 size-6" />
        <h3 className="text-lg font-bold wrap-anywhere lg:text-2xl">
          {repo.name}
        </h3>
      </div>
      <div className="flex grow flex-col p-4 text-sm md:text-base lg:text-lg">
        <p className="wrap-anywhere">{repo.description}</p>
        <div className="flex grow flex-col justify-end">
          <div className="mt-3 flex flex-wrap items-center gap-y-2">
            <div className="mr-2 flex flex-row">
              <StarIcon
                aria-label="Stars"
                className="my-auto mr-1 size-6 text-star"
              />
              <p className="my-auto font-bold">{repo.stars}</p>
            </div>
            <div className="mr-2 flex flex-row">
              <GitForkIcon aria-label="Forks" className="my-auto h-6 w-7" />
              <p className="my-auto font-bold">{repo.forks}</p>
            </div>
            <div className="mr-2 flex flex-row">
              <CodeIcon
                className={cn(
                  "my-auto mr-1 size-6",
                  getLanguageColorClass(repo.language),
                )}
              />
              <p className="my-auto font-bold">{repo.language}</p>
            </div>
            {repo.saved === true ? (
              <span className="text-sm">Saved counts</span>
            ) : null}
          </div>
        </div>
      </div>
    </a>
  );
}

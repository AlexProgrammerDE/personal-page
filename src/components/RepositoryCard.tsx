import { ArchiveIcon, CodeIcon, GitForkIcon, StarIcon } from "lucide-react";
import * as motion from "motion/react-client";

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
    <motion.div
      initial="hidden"
      animate="visible"
      whileHover={{
        rotateZ: 0.5,
        scale: 1.02,
        transition: {
          duration: 0.25,
        },
      }}
      whileTap={{
        scale: 0.95,
        transition: {
          duration: 0.25,
        },
      }}
      transition={{ type: "spring", stiffness: 200, damping: 10 }}
      variants={{
        hidden: {
          scale: 0.95,
          opacity: 0,
          transition: {
            delay: 0.25,
          },
        },
        visible: {
          scale: 1,
          opacity: 1,
          transition: {
            delay: 0.25,
          },
        },
      }}
      className="flex cursor-pointer flex-col justify-center"
    >
      <div className="flex h-40 flex-col rounded-xl bg-section-dark shadow-lg">
        <a href={repo.url}>
          <div className="flex flex-row rounded-xl bg-section-darkest px-3 py-1">
            <ArchiveIcon className="my-auto mr-2 size-6" />
            <h4 className="text-lg font-bold md:text-2xl">{repo.name}</h4>
          </div>
        </a>
        <div className="flex grow flex-col p-4 text-sm md:text-xl">
          <p>{repo.description}</p>
          <div className="flex grow flex-col justify-end">
            <div className="mt-2 flex flex-row">
              <div className="mr-2 flex flex-row">
                <StarIcon className="my-auto mr-1 size-6 text-star" />
                <p className="my-auto font-bold">{repo.stars}</p>
              </div>
              <div className="mr-2 flex flex-row">
                <GitForkIcon className="my-auto h-6 w-7" />
                <p className="my-auto font-bold">{repo.forks}</p>
              </div>
              <div className="mr-2 flex flex-row">
                <CodeIcon className="my-auto mr-1 size-6" />
                <p
                  className={cn(
                    "my-auto font-bold",
                    getLanguageColorClass(repo.language),
                  )}
                >
                  {repo.language}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

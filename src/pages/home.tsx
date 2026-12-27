import {
  SiBluesky,
  SiGithub,
  SiModrinth,
  SiNamemc,
  SiSpotify,
  SiYoutube,
} from "@icons-pack/react-simple-icons";
import { ArrowDownIcon } from "lucide-react";

import type { Repository, UserData } from "~/lib/github-types";

import AboutMeBlock from "../components/AboutMeBlock";
import ProfileImage from "../components/ProfileImage";
import RepositoryCard from "../components/RepositoryCard";

const badges = [
  "Java",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "React",
  "Next.js",
  "HTML5",
  "CSS3",
  "MariaDB",
  "MySQL",
  "MongoDB",
  "Docker",
  "nginx",
  "Gradle",
  "npm",
  "Git",
  "GitHub",
  "GitHub Actions",
  "Dependabot",
  "Jenkins",
  "Vercel",
  "IntelliJ IDEA",
  "WebStorm",
  "Linux",
  "Debian",
  "Pop!_OS",
  "Android",
  "LineageOS",
  "Windows",
  "Raspberry Pi",
  "Firefox",
  "GIMP",
  "Microsoft Office",
  "Google",
  "Microsoft",
  "Samsung",
  "PlayStation 4",
  "Spotify",
] as const;

export default function Index({
  userData,
  repositories,
}: {
  userData: UserData;
  repositories: Repository[];
}) {
  return (
    <main className="w-full flex-col">
      <header className="header-size flex w-full flex-col justify-center">
        <div className="flex grow justify-center text-center">
          <div className="z-20 flex flex-col justify-center">
            <h1 className="mb-4 text-2xl font-extrabold md:text-5xl">
              Hi 👋, I&apos;m Alex
            </h1>
            <p className="mb-4 text-lg font-extrabold md:text-xl">
              Freelance Student and Open-Source Developer
            </p>
          </div>
        </div>
        <div className="mb-4 flex flex-row justify-center">
          <a
            href="#projects"
            aria-label="View projects"
            className="z-20 flex size-12 flex-col justify-center rounded-full bg-brighter motion-safe:animate-bounce"
          >
            <div className="flex flex-row justify-center">
              <ArrowDownIcon className="size-8" />
            </div>
          </a>
        </div>
        <div className="header-size absolute z-10 w-screen max-w-full bg-section landing-diagonal md:landing-diagonal-md" />
      </header>
      <section id="projects" className="min-h-screen w-full bg-section">
        <div className="z-20 container flex h-full flex-col p-2 pt-4">
          <h2 className="mt-4 text-2xl font-bold md:text-5xl">Projects</h2>
          <div className="mt-6 mb-4 grid grid-cols-1 gap-4 md:mt-20 md:mb-14 md:grid-cols-2 md:gap-8">
            {repositories.map((repo) => (
              <RepositoryCard key={repo.url} repo={repo} />
            ))}
          </div>
          <div className="mb-2 flex grow flex-row justify-center">
            <a
              href="https://github.com/AlexProgrammerDE?tab=repositories"
              className="self-center rounded-md bg-section-dark px-4 py-2 text-xl font-bold shadow-md hover:bg-section-darkest motion-safe:transition-transform motion-safe:hover:scale-105"
            >
              All projects on GitHub
            </a>
          </div>
        </div>
      </section>
      <section
        id="about-me"
        className="flex min-h-screen w-full flex-col bg-content"
      >
        <div className="section2-diagonal absolute z-10 h-screen w-screen max-w-full bg-section" />
        <div className="z-20 container mt-24 flex min-h-screen flex-col p-2 pb-8">
          <AboutMeBlock />
        </div>
      </section>
      <section
        id="stats"
        aria-label="Profiles and interests"
        className="w-full bg-section shadow-2xl"
      >
        <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 py-12 md:px-8 md:py-20">
          <div className="grid items-start gap-6 md:grid-cols-2">
            <section className="flex min-w-0 flex-col gap-5 rounded-xl bg-github p-6">
              <a
                href="https://github.com/AlexProgrammerDE"
                className="flex items-center gap-4 hover:underline"
              >
                <ProfileImage
                  src={userData.avatar}
                  width={64}
                  height={64}
                  alt=""
                  className="size-16 shrink-0 rounded-lg"
                  fallback={
                    <img
                      alt=""
                      src="/pfp.png"
                      width={64}
                      height={64}
                      className="size-16 shrink-0 rounded-lg"
                    />
                  }
                />
                <h2 className="text-xl font-bold wrap-anywhere">
                  {userData.name} on GitHub
                </h2>
              </a>
              {userData.bio === "" ? null : (
                <p className="wrap-anywhere">{userData.bio}</p>
              )}
              <div className="flex flex-wrap gap-6">
                <a
                  className="flex flex-col hover:underline"
                  href="https://github.com/AlexProgrammerDE?tab=followers"
                >
                  <strong className="text-2xl">{userData.followers}</strong>{" "}
                  Followers
                </a>
                <a
                  className="flex flex-col hover:underline"
                  href="https://github.com/AlexProgrammerDE?tab=repositories"
                >
                  <strong className="text-2xl">{userData.repoCount}</strong>{" "}
                  Repositories
                </a>
              </div>
              {userData.saved === true ? (
                <p className="text-sm">
                  Showing saved profile data. GitHub did not return an update.
                </p>
              ) : null}
            </section>
            <a
              className="flex min-w-0 items-center justify-center self-stretch rounded-xl bg-editor font-bold hover:underline"
              href="https://open.spotify.com/user/songraper"
            >
              <ProfileImage
                width={400}
                height={330}
                className="h-auto w-full rounded-xl"
                alt="Recently played on Spotify"
                src="https://spotify-recently-played-readme.vercel.app/api?user=songraper"
                fallback={
                  <span className="flex items-center gap-3 p-6">
                    <SiSpotify className="size-7" />
                    View my Spotify profile
                  </span>
                }
              />
            </a>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold">Me in badges</h2>
            <ul className="flex flex-wrap gap-2">
              {badges.map((badge) => (
                <li
                  key={badge}
                  className="rounded-md bg-section-darkest px-3 py-1 text-sm font-medium"
                >
                  {badge}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section id="contact" className="footer-size w-full md:footer-size-md">
        <div className="footer-size container flex flex-col justify-center md:footer-size-md">
          <div className="flex flex-col justify-center md:flex-row">
            <div className="mx-4 mb-3 flex flex-col md:mb-0">
              <p className="mb-2 text-3xl font-bold">Like my work?</p>
              <div className="flex flex-row md:justify-center">
                <a
                  href="https://github.com/AlexProgrammerDE"
                  className="flex flex-row rounded-md bg-github px-4 py-2.5 font-bold shadow-lg"
                >
                  <p className="mr-2 flex flex-col justify-center">
                    Follow me on
                  </p>
                  <SiGithub className="h-8 w-fit fill-current" />
                </a>
              </div>
            </div>
            <div className="mx-4 border md:mx-0 md:w-0.5" />
            <div className="mx-4 mt-3 flex flex-col md:mt-0">
              <div className="mb-2 flex flex-wrap gap-2">
                <a
                  title="Bluesky"
                  href="https://bsky.app/profile/pistondev.bsky.social"
                >
                  <SiBluesky width="24" height="24" className="fill-current" />
                </a>
                <a
                  title="Spotify"
                  href="https://open.spotify.com/user/songraper"
                >
                  <SiSpotify width="24" height="24" className="fill-current" />
                </a>
                <a
                  title="Youtube"
                  href="https://www.youtube.com/channel/UC86szSBHNiuIXC7hIfrMYtg"
                >
                  <SiYoutube width="24" height="24" className="fill-current" />
                </a>
                <a
                  title="Modrinth"
                  href="https://modrinth.com/user/pistonmaster"
                >
                  <SiModrinth width="24" height="24" className="fill-current" />
                </a>
                <a
                  title="NameMC"
                  href="https://namemc.com/profile/Pistonmaster.1"
                >
                  <SiNamemc width="24" height="24" className="fill-current" />
                </a>
              </div>
              <a href="/discord" title="Discord Server">
                <ProfileImage
                  fallback={
                    <span className="font-bold underline">
                      Join my Discord server
                    </span>
                  }
                  width={320}
                  height={76}
                  alt="Discord Server Invite Banner"
                  className="h-auto max-w-full shadow-xl"
                  src="https://discord.com/api/guilds/739784741124833301/widget.png?style=banner2"
                />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

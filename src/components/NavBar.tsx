import { SiDiscord, SiGithub } from "@icons-pack/react-simple-icons";

export default function NavBar() {
  return (
    <header className="h-20 text-xl font-bold text-text">
      <nav
        aria-label="Social profiles"
        className="container flex grow flex-row justify-end pb-0"
      >
        <div className="p-5 text-center">
          <a aria-label="GitHub" href="https://github.com/AlexProgrammerDE">
            <SiGithub className="h-8 w-fit" />
          </a>
        </div>
        <div className="p-5 text-center">
          <a aria-label="Discord" href="/discord">
            <SiDiscord className="h-8 w-fit" />
          </a>
        </div>
      </nav>
    </header>
  );
}

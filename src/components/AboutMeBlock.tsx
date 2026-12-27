import { CodeIcon, EyeIcon } from "lucide-react";
import { useState } from "react";
import Markdown from "react-markdown";
import type { Components } from "react-markdown";

import ProfileImage from "~/components/ProfileImage";
import { cn } from "~/lib/utils";

const components: Components = {
  img: ({ src, alt }) => (
    <ProfileImage src={typeof src === "string" ? src : ""} alt={alt ?? ""} />
  ),
};

const defaultText = `# About Me

[![Contains cat GIFs](https://forthebadge.com/images/badges/contains-cat-gifs.svg)](https://forthebadge.com)
[![Powered by black magic](https://forthebadge.com/images/badges/powered-by-black-magic.svg)](https://forthebadge.com)

## Who is this guy?

Hi! I'm Alex aka AlexProgrammerDE and aka Pistonmaster. I have quite a passion for Minecraft and have learned lots of
programming languages and frameworks over the years. I am currently a student at a German university.

## What does describe me?

I am an enthusiastic and creative person. I like to create and learn new things. I can also work well in a team and
take responsibility.

I am also a big fan of Open Source and my [GitHub profile](https://github.com/AlexProgrammerDE) is very active. Many of
my projects are Minecraft related.

[secret message]: <> (cats are cute :3)

## What are my skills?

I code in Java and TypeScript mainly. I also have a bit of experience with Python and C#. I am very flexible with what I
do, so I can adapt to most situations. I work well with Minecraft Plugin development and Website Design/Coding, but I'm
also capable of Sys Admin, Linux, and Virtualization with VMs and Docker.

I've collected a lot of experience with running and managing Minecraft servers and did set up dedicated machines in
datacenters and configured DDoS protection. I've also worked on a few projects with Minecraft plugins and websites.

![cat gif](https://media1.tenor.com/m/cbf1-eBnBbkAAAAC/pusheen-pusheen-cat.gif)

[extra gif 1]: <> (https://media.tenor.com/blwK0rdIId8AAAAi/cat-oiiaoiia-cat.gif)
[extra gif 2]: <> (https://media.tenor.com/3VK7UIf_5R8AAAAj/good-morning.gif)
[extra gif 3]: <> (https://media1.tenor.com/m/D79VE1UsarUAAAAd/meaw.gif)
[extra gif 4]: <> (https://media1.tenor.com/m/QkINQgRwWgUAAAAd/cat-rave.gif)
[extra gif 5]: <> (https://media.tenor.com/HGWcMb_HJo8AAAAi/cat-cat-meme.gif)`;

export default function AboutMeBlock() {
  const [text, setText] = useState(defaultText);
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="flex size-full min-w-0 grow flex-col rounded-2xl border border-editor-border bg-editor">
      <div className="flex h-14 flex-row rounded-t-2xl bg-editor-toolbar">
        <button
          type="button"
          className={cn(
            "flex w-32 flex-row justify-center rounded-tl-2xl p-2 text-lg font-bold md:w-40 md:text-xl",
            { "bg-editor": !isEditing },
          )}
          aria-pressed={!isEditing}
          onClick={() => {
            setIsEditing(false);
          }}
        >
          <EyeIcon className="my-auto mr-2 size-4 md:size-6" />
          <p className="my-auto">Preview</p>
        </button>
        <button
          type="button"
          className={cn(
            "flex w-32 flex-row justify-center rounded-tr-none p-2 text-lg font-bold md:w-40 md:text-xl",
            { "bg-editor": isEditing },
          )}
          aria-pressed={isEditing}
          onClick={() => {
            setIsEditing(true);
          }}
        >
          <CodeIcon className="my-auto mr-2 size-4 md:size-6" />
          <p className="my-auto">Edit File</p>
        </button>
      </div>
      <div className="flex min-w-0 grow flex-col gap-3 p-4 md:p-6">
        {isEditing ? (
          <p className="text-sm" id="preview-note">
            Edits stay in this tab. Reload the page to restore the original.
          </p>
        ) : null}
        <textarea
          hidden={!isEditing}
          aria-label="About me Markdown"
          aria-describedby={isEditing ? "preview-note" : undefined}
          className="min-h-96 w-full grow resize-y rounded-md border border-editor-border bg-editor p-3 font-mono text-base focus-visible:outline-2 focus-visible:outline-text"
          spellCheck={false}
          value={text}
          onChange={(event) => {
            setText(event.currentTarget.value);
          }}
        />
        {isEditing ? null : (
          <div className="prose max-w-none grow wrap-anywhere prose-invert">
            <Markdown components={components}>{text}</Markdown>
          </div>
        )}
      </div>
    </div>
  );
}

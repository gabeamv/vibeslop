# vibeslop

fun vibecoded projects for concepts that i eventually wanna learn

Built with Next.js, TypeScript and Tailwind CSS.

## Run it

Needs [Node.js](https://nodejs.org) (LTS).

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Add a project

Add an object to the list in `src/data/projects.ts`:

```ts
{
  slug: "my-project",
  title: "My Project",
  tagline: "One punchy line.",
  description: "What it does.",
  concept: "What it is an excuse to learn",
  stack: ["Go"],
  repo: "https://github.com/gabeamv/my-project",
  youtube: "https://youtu.be/VIDEO_ID",
}
```

`repo` and `youtube` are optional. The video has to allow embedding to play on the site (unlisted is fine, private is not).

Team colors live in `src/lib/ink.ts`.

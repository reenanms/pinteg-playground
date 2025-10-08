# pinteg-playground

This repository is a small playground for the `pinteg` project — an interactive UI to build, preview and experiment with pinteg JSON schemas and example objects.

## Features

- Edit JSON schemas with a rich Monaco JSON editor (with schema-aware diagnostics).
- Edit example objects and populate the rendered pinteg form.
- Keep a list of named schema "types" and reuse them across experiments.
- A right-hand preview (the pinteg viewer) renders forms from the schema and can apply an input object and readonly mode.
- A handful of example schema/object files are available under the `examples/` folder.

## Quick start

1. Install dependencies:

```pwsh
npm install
```

2. Run the dev server:

```pwsh
npm run start
```

Open http://localhost:3000 in your browser.

## Notes

- This project was incrementally migrated to TypeScript. If you see TypeScript peer warnings from CRA/react-scripts, consider using a CRA-supported TypeScript version (eg. 4.9.x) for a warning-free developer experience.
- There are known transitive vulnerability warnings from some development dependencies. They do not block local development but should be addressed before production use.

## Where to look

- Examples: `examples/`
- Main UI: `src/App.tsx`
- Pinteg preview component: `src/components/PintegViewer.tsx`
- JSON editor/validator: `src/components/JsonValidator.tsx`

If you want, I can add an examples picker to the UI or finish the TypeScript migration fully.

## Deploying to Vercel

This project is ready to deploy to Vercel as a static site (Create React App build output).

1. Install the Vercel CLI (optional but useful):

```pwsh
npm i -g vercel
```

2. From the project root, run:

```pwsh
vercel login
vercel
```

Follow the interactive prompts (choose the project name, team, etc.). Vercel will run `npm run build` and publish the `build/` directory.

Alternatively, connect the GitHub repository in the Vercel dashboard and set the Framework Preset to `Create React App` (or leave autodetect). Set the build command to `npm run build` and the output directory to `build`.

Notes:
- If you downgraded TypeScript to match CRA's supported version (4.9.x), ensure the change is committed to `package.json` before deploying.
- The `vercel.json` file in the repo configures the static build output and a fallback route to `index.html` for SPA routing.


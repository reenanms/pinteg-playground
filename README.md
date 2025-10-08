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

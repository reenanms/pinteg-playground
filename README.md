# pinteg-playground

pinteg-playground is a small interactive playground for the pinteg project — it helps you author, validate and preview pinteg JSON schemas and example objects in a live UI.

Live demo

- Deployed site: https://pinteg-playground.vercel.app/

About

- This repository is a playground for the pinteg project: https://github.com/reenanms/pinteg
- It bundles a Monaco-based JSON editor for schema/object editing, an in-browser AJV-based validator, and a preview component that renders the JSON schema using `pinteg`.

Quick start (development)

1. Install dependencies

```pwsh
npm install
```

2. Start the dev server

```pwsh
npm run start
```

3. Build for production

```pwsh
npm run build
```

How examples are provided

- Example JSON files live under the `examples/` folder. The app also contains a generated TypeScript resource at `src/resources/examples.ts` for convenience.

Contributing

- Feel free to open issues or PRs against the repository. If you want to add more examples, drop them into `examples/` or update `src/resources/examples.ts`.

License

- This project follows the license in the upstream `pinteg` repo unless otherwise specified.


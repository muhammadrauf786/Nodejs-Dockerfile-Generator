# Node.js Dockerfile Generator: Multi Stage Draft Sketch

Node.js CLI sketch that scans package.json dependency names, drafts a two stage Dockerfile and .dockerignore, and asks before replacing an existing Dockerfile.

Full write-up: https://muhammadrauf.com/nodejs-dockerfile-generator-multi-stage-alpine/

## Honest scope, read first

Checked on 2026-12-27 by static trace and syntax checks. The scanner, generator, and file writer contain escaped template literals and cannot load as committed. The entry point and test parse but import broken modules. The test uses Jest style globals, Jest is not declared, and the package test script runs it directly with Node instead of Jest. There is no lockfile, declared Node engine, or packageManager field. Dependencies, Docker, the model, and tests were not run.

The scanner keeps only dependency names, development dependency names, a four name native check in runtime dependencies, a build script boolean, and a start label. It discards versions, lockfile type, workspaces, engines, framework, build output, port, environment names, and required runtime assets. Native detection misses Prisma in development dependencies and many native or browser packages, and detection does not change mock output. Without a model key, every project gets the same unlabelled Node 18 Alpine file that always builds, copies only dist, and starts with npm start. Live model JSON is parsed with no schema, USER node verification, hadolint, docker build, scan, or smoke test. The writer asks before replacing Dockerfile but silently overwrites .dockerignore, with no diff, backup, or atomic write.

## What exists

- package.json dependency name scanner sketch
- Fixed Node 18 Alpine multi stage mock output
- Live model Dockerfile and .dockerignore draft path
- Existing Dockerfile overwrite prompt
- Jest style scanner test

## Installation

```bash
git clone https://github.com/muhammadrauf786/Nodejs-Dockerfile-Generator.git
cd Nodejs-Dockerfile-Generator
npm install
npm start
```

Node.js 18 or newer is the intended baseline. The documented start command will fail until module syntax, test runner, and lockfile are repaired. Review generated files before building or committing them.

## Safer workflow

1. Repair syntax, declare Node engine and package manager, add a lockfile, and run Jest through the test script.
2. Scan lockfile type, workspaces, engines, framework, build output, start command, port, environment names, native versions, install scripts, and runtime assets.
3. Choose npm, Yarn, pnpm, or Bun from the lockfile. Use frozen installs and manifest first layer caching.
4. Select Alpine or Debian slim from native compatibility tests. Install build tools only in the builder and import native modules in the final image.
5. Generate from bounded templates, validate schema, and reject root final stages, secret copies, and remote shell execution.
6. Preview diffs for both files. Write atomically with backups or candidate filenames.
7. Run hadolint, docker build, vulnerability and secret scans, non root check, startup smoke test, and size report.

## Testing

Needed coverage: clean startup, correct Jest runner, Express without build, TypeScript dist, Next.js standalone, Prisma, Sharp, pnpm workspaces, missing lockfile, existing files, and malformed model replies.

## Limitations

- Scanner, generator, and writer cannot load; wrong test runner; no lockfile
- Four native names only, runtime dependencies only, detection unused by mock output
- Fixed Node 18 Alpine mock assumes build, dist, npm, lockfile, and npm start
- USER node requested in prompt but live output never validated
- No hadolint, docker build, image scan, size measure, or smoke test
- Dependency names sent external with no warning or redaction
- .dockerignore silently overwritten; no diff, backup, or atomic pair write

## Contributing

See CONTRIBUTING.md. Synthetic package fixtures only.

## License

MIT License. See the `LICENSE` file for details. Copyright holder Muhammad Rauf as stated in that file.

Maintainer: Muhammad Rauf. Related AI automation work: https://muhammadrauf.com/ai-solutions/

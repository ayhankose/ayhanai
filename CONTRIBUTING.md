# Contributing to AyhanAI

Start with a small change to a prepared reply, a follow-up test or the [offline guide](./docs/guide.md). Use English for submissions and fictional examples. Keep the CLI offline and free of dependencies.

## Before you commit

1. Fork and clone the project. Create a branch. Use Node.js 24 or newer and Git.
2. Review [the hooks](./.githooks) and [the guard](./scripts/guard.mjs). Check `git config --get core.hooksPath` first. If the repository has no custom hooks, enable these with `git config --local core.hooksPath .githooks`. Existing hook users can integrate the two checks with their own workflow.
3. Run `node cli.mjs`. Edit [the example replies](./demo-en.ts) and add tests in [demo.test.mjs](./demo.test.mjs).
4. Run `node --test demo.test.mjs scripts/guard.test.mjs`. Stage only intended paths. Inspect `git diff --cached` and run `node scripts/guard.mjs --staged`.
5. Open a pull request with one before-and-after example. Report security concerns [privately](./SECURITY.md).

## Publication boundary

The pre-commit check reads staged Git objects. The pre-push check examines the pushed tip and outgoing commits. A clean final diff can still have sensitive intermediate commits. GitHub Actions runs the checks again after submission.

New paths require explicit review in both `.gitignore` and the guard. Review the actual pixels of every changed preview. Only then record that file’s SHA-256 digest in `scripts/preview-sha256.json`. Never approve unknown images in bulk.

If a check fails, stop and review the staged files and outgoing history before sharing anything. A local hook only protects clones where it is enabled. See [the release guide](./docs/releases.md) for maintainer instructions.

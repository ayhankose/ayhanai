# Publishing the offline demo

Only maintainers should push release tags. Keep version numbers in the form `vMAJOR.MINOR.PATCH`.

1. Update the version in `package.json` and add a matching `## vMAJOR.MINOR.PATCH — YYYY-MM-DD` section to [the changelog](../CHANGELOG.md). Use the section body as release notes.
2. Follow the [publication checks](../CONTRIBUTING.md). Merge the reviewed changes to `main` and verify the [Checks workflow](https://github.com/ayhankose/ayhanai/actions/workflows/checks.yml) on that commit.
3. In a clean checkout of that commit, run `node scripts/release.mjs vMAJOR.MINOR.PATCH` with the actual version. Inspect the ZIP under `dist/` and run its tests after extraction.
4. Create an annotated tag on the tested commit with `git tag -a vMAJOR.MINOR.PATCH -m "AyhanAI offline demo"`. Push just that tag with `git push origin vMAJOR.MINOR.PATCH`.
5. Verify the [release workflow](https://github.com/ayhankose/ayhanai/actions/workflows/release.yml) and check the published ZIP and `SHA256SUMS`. GitHub also lists automatic source archives of the public repository.

The workflow checks ancestry, version, notes and tests, then builds the demo from a fixed list of Git objects. It runs the extracted tests before publishing. No package registry or application credentials are needed. If a published release needs a correction, use a new patch version.

## Verify a download

Download the ZIP and `SHA256SUMS` into the same directory. Run `sha256sum -c SHA256SUMS` on Linux or `shasum -a 256 -c SHA256SUMS` on macOS. In PowerShell run `Get-FileHash -Algorithm SHA256 .\ayhanai-demo-v0.1.0.zip` with the downloaded file name and compare the result with `SHA256SUMS`.

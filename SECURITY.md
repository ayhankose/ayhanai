# Security policy

[Report a vulnerability privately on GitHub](https://github.com/ayhankose/ayhanai/security/advisories/new).

We review reports against the latest demo release and the current `main` branch. Include the affected version or commit, expected behavior, impact and minimal reproduction steps with fictional data. For web issues, describe the affected page without private URLs or session details.

Keep credentials, private conversations, personal information and system logs out of issues, pull requests, Discord and screenshots. If a credential has been exposed, revoke or rotate it immediately and contact the maintainer privately.

## Publication controls

The local hooks and CI check approved paths, file types, image digests and common credential patterns. They are a backstop for manual review. A matching digest only confirms the image has not changed since review. Use a clean guest session and fictional examples for screenshots.

Read [the contribution guide](./CONTRIBUTING.md) before enabling hooks. Never add application configuration, databases, user data or service integrations to this repository.

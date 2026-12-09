# Changelog

Published release notes live on [GitHub Releases](https://github.com/nsgo-dev/nsgo-scenra/releases); upcoming changes wait in [`changelog.d/`](changelog.d/README.md).

## [0.5.3] - 2026-12-09

### Added

- Show the EveryAPI wallet balance on the Accounts settings page when the everyapi CLI is signed in. (#67 by @houko)

### Fixed

- Stop asking to sign in again when an agent's stored token has only aged out, which its CLI refreshes as it runs. (#65 by @houko)
- Label an account whose stored sign-in only needs refreshing as refreshing on next use instead of expired. (#67 by @houko)

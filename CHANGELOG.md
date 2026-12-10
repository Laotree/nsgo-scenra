# Changelog

Published release notes live on [GitHub Releases](https://github.com/nsgo-dev/nsgo-scenra/releases); upcoming changes wait in [`changelog.d/`](changelog.d/README.md).

## [0.5.5] - 2026-12-10

### Added

- Add a `video` element that plays a clip of `assets/` on the canvas and shows its poster in previews and rendered images. (#83 by @houko)

### Changed

- Ship a newer Kiln, whose assemblies keep each sculpt part's triangle target instead of exporting its full mesh, and from now on the latest Kiln with every release. (#82, #85 by @houko)

### Fixed

- Stop reloading unreferenced assets, remounting the canvas on unrelated asset changes, and decoding animated GIFs in unseen layout probes or Home covers. (#84 by @houko)

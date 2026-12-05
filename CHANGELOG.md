# Changelog

Published release notes live on [GitHub Releases](https://github.com/oneo-me/nsgo-scenra/releases); upcoming changes wait in [`changelog.d/`](changelog.d/README.md).

## [0.4.0] - 2026-12-05

### Added

- Choose a light or dark theme, or follow the system. (#8 by @oneo-me)
- Open a folder or a Scenra file by dropping it on the Home tab. (#10 by @oneo-me)
- Draw Liquid Glass on design boxes, slots and component uses with `glass=`. (#7 by @oneo-me)
- Preview `.scenra` files and show their thumbnails in the macOS Finder. (#9, #11 by @oneo-me)
- Add design variables with modes in a folder's `variables.yaml`, listed on a **Variables** page. (#14 by @oneo-me)
- Lay out an app's platforms as nested projects sharing the components, views, flows, pictures, catalogs and variables around them. (#16 by @oneo-me)
- Add `scenraview.Preview` and `scenraview.Thumbnail`. (#9, #11 by @oneo-me)
- Add `scenraview.Still.Files` and `scenraview.ProjectFiles`. (#20 by @oneo-me)
- Add `OnElementMenu` and `OnNodeMenu` to `scenraview.Options`. (#5 by @oneo-me)

### Changed

- Open the settings in a dialog from a gear at the end of the title bar. (#8 by @oneo-me)
- Float the sidebar and the assistant as cards over the canvas. (#10 by @oneo-me)
- Drop recent folders that no longer exist from the Home tab. (#10 by @oneo-me)
- List a folder's screens by platform, flows, views and components in sidebar tabs, replacing the **Components** page. (#21 by @oneo-me)
- Teach the bundled skills layout, multilingual, dark mode and render-check guidelines for cleaner designs. (#6 by @oneo-me)

### Fixed

- Fix `scenraview.Still` drawing a view that fills an outlet outside its host. (#13 by @oneo-me)

# Changelog

Published release notes live on [GitHub Releases](https://github.com/oneo-me/nsgo-scenra/releases); upcoming changes wait in [`changelog.d/`](changelog.d/README.md).

## [0.5.0] - 2026-12-08

### Added

- Name designs, components and flows in several languages with `key=` on their first line, which shows the message of `locales/` in the editor's language, group and all. (#24 by @oneo-me)
- Outline a selected component use in purple and open its component's file on a double click. (#25 by @oneo-me)
- Add a right inspector sidebar with a synced layers tree, SVG previews and editable comment and note properties. (#27, #28 by @oneo-me)
- Add a Wireframe Mode toggle to the design canvas toolbar and View menu (`⌘Y` / `Ctrl+Y`). (#34 by @oneo-me)
- Resize the left sidebar, right inspector and layers/properties split by dragging their edges, with double-click reset and persisted widths. (#35 by @oneo-me)

### Changed

- Float the assistant's composer at the window's bottom center with labeled Send/Stop controls, growing into one card with the conversation while focused. (#26, #32 by @oneo-me)
- Center the floating canvas toolbars horizontally at the top of the workspace panes. (#32 by @oneo-me)
- Select tappable elements on right-click and edit comments and notes in the inspector instead of a floating canvas remark card. (#33 by @oneo-me)

### Fixed

- Allow Antigravity models to start conversations with Scenra's MCP server. (#29 by @oneo-me)
- Match the empty workspace background to the design canvas. (#30 by @oneo-me)

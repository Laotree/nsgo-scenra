# Changelog

Published release notes live on [GitHub Releases](https://github.com/nsgo-dev/nsgo-scenra/releases); upcoming changes wait in [`changelog.d/`](changelog.d/README.md).

## [0.5.2] - 2026-12-09

### Added

- Support 9-slice image scaling with `slice` and `slice-scale` on `image` elements. (#48 by @oneo-me)
- Support `mask=` progress clipping (`bottom`/`top`/`left`/`right`) and radial clock-sweep overlays (`sweep-cw`/`sweep-ccw`) on `box` and `image` elements. (#50 by @oneo-me)
- Support image fit modes (`object-*`) and texture tiling with `repeat` and `tile-scale` on `image` elements. (#55 by @oneo-me)
- Support `rendering=pixelated` on `image` elements for crisp nearest-neighbor pixel-art scaling. (#45 by @oneo-me)
- Inherit image assets from the opened repository root's `assets/` folder for `design/` projects and their nested platforms. (#47 by @oneo-me)
- Load custom `.ttf` and `.otf` project fonts from `assets/fonts/` (including inherited assets) and map `font-serif` alongside `font-sans` and `font-mono` in `variables.yaml`. (#54 by @oneo-me)
- Add an About page to the settings with the app's icon, version, a check for updates and links to the website, release notes, source, issues and license. (#52 by @houko)
- Add Window and Help menus, with minimize, zoom, full screen, tab switching on Ctrl+Tab and links to the website, release notes and issues. (#56 by @houko)
- Add File › Open Recent, Reopen Closed Tab on ⌘⇧T and recent folders in the Dock menu. (#56 by @houko)
- Add an Assistant menu that focuses the composer on ⌘L, stops the agent on ⌘. and finds in the conversation on ⌘F. (#56 by @houko)
- Add a context menu to folder tabs that reveals the folder, copies its path and closes the other tabs. (#56 by @houko)
- Show a spinner on tabs whose agent is working. (#56 by @houko)
- Offer Open Folder and the drop hint on the empty Home page. (#57 by @houko)
- Show a recent folder in the Finder, copy its path or clear the list from its card's menu. (#57 by @houko)
- Show when each recent folder was last opened, and its full path on hover. (#57 by @houko)
- Outline the Home page with a drop target while a folder or file is dragged over it. (#57 by @houko)
- Add a Back button to the design toolbar after a tap opens another design. (#59 by @houko)
- Show the zoom level in the canvas toolbars, which returns to 100% when pressed. (#59 by @houko)
- Add Reveal in Finder and Copy Path to the sidebar's files. (#59 by @houko)
- Offer to ask the assistant in a folder with no Scenra files yet, and to fix a broken `variables.yaml`. (#59 by @houko)
- Add copy to the assistant's replies and retry to a failed or stopped last turn. (#58 by @houko)
- Show the first line of a reply, or its error, over the docked composer when a run ends while the conversation is hidden. (#58 by @houko)
- Suggest prompts in an empty conversation. (#58 by @houko)
- Date each conversation in the conversations menu. (#58 by @houko)
- Add an Accounts page to the settings showing the agents' usage limits and expired sign-ins. (#58 by @houko)
- Link the assistant's notices about agents and models turned off to the agents' settings. (#58 by @houko)
- Attach files and images to assistant messages from a paperclip button, a drop on the composer or a pasted image. (#61 by @houko)
- Add switches to the About settings that turn automatic update checks, and on macOS downloads, on or off, with when the last check ran. (#60 by @houko)
- Add a test of the conversation-title model to its settings. (#60 by @houko)
- Find settings by Chinese words such as 外观 and 隐私 when searching. (#60 by @houko)

### Changed

- Ask before closing a tab, closing the window or quitting stops an agent at work. (#56 by @houko)
- Reopen the window at its last size and position, without the system title bar flashing first. (#56 by @houko)
- Label the close item Close Window on the Home tab. (#56 by @houko)
- Open a recent folder on the design it showed last. (#57 by @houko)
- Show a placeholder cover for recent folders without designs. (#57 by @houko)
- Say why a folder or file did not open in the interface's language. (#57 by @houko)
- Fit designs and components clear of the canvas toolbar and the assistant's composer. (#59 by @houko)
- Hide the inspector while no file is open. (#59 by @houko)
- Name unnamed boxes in the Layers tree by what they hold. (#59 by @houko)
- Describe an element's tap and a design's device in words in the inspector. (#59 by @houko)
- Show the keyboard shortcuts in the canvas tools' tooltips and stop zooming at its bounds. (#59 by @houko)
- Remember wireframe mode, the design language and the design theme across restarts. (#59 by @houko)
- Ask before deleting a conversation. (#58 by @houko)
- Tell agents that fail to start, agents turned off and expired sign-ins apart from no agent being installed. (#58 by @houko)
- Keep the conversation-title API key in the system's secure store, moving one saved before out of plain storage, which keeps it only where the store fails. (#60 by @houko)
- Name the design language and theme menus' "Follow app" choice 跟随应用 in Chinese. (#60 by @houko)

### Fixed

- Preserve alpha transparency on loaded image elements by removing the default `bg-muted` backdrop. (#46 by @oneo-me)
- Undo and redo the canvas's document with ⌘Z and ⌘⇧Z, which did nothing outside a text field. (#56 by @houko)
- Bring back View › Components on ⌘⇧K, which no longer opened from anywhere. (#56 by @houko)
- Keep the web demo's shortcuts in step with the menu, adding ⌘Y and undo. (#56 by @houko)
- Save every tab's changes as the app quits, which ⌘Q dropped. (#56 by @houko)
- Keep recent folders on an unmounted drive instead of erasing them at launch. (#57 by @houko)
- Keep the recent folders' order when tabs reopen at launch. (#57 by @houko)
- Refuse a dropped file that is not a Scenra file instead of opening its folder. (#57 by @houko)
- Keep a tab working after its folder leaves the recent list. (#57 by @houko)
- Tell when the file shown is moved or deleted, and keep unsaved changes from recreating it. (#59 by @houko)
- Name Grok Build instead of the retired Cursor among the supported agents. (#58 by @houko)
- Keep a conversation's turns from before switching its agent when it resumes. (#58 by @houko)
- Open the assistant when asking it to fix a file while it cannot take the request. (#58 by @houko)
- Keep what is typed in the composer while a folder's first conversation starts. (#58 by @houko)

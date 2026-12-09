# @asicupv/paella-core

## 3.0.0-beta.5

### Patch Changes

- Prepare the next Paella Player 3 beta: load translations on demand in core and localized plugins; add asynchronous language preparation; reuse HTML video playback for MP4 and adapt multi-quality playback; fix menu focus, preview thumbnails, keyboard playback shortcuts and caption rendering; replace LangChain community adapters with local WebLLM and embeddings integrations and improve chat error handling; fix Matomo consent and tracking events; correct Embed API CommonJS packaging; update dependencies, build configuration and TypeScript declarations; minify core production builds and bundle input normalization CSS locally.

## 3.0.0-beta.4

### Patch Changes

- Fix bug in audio video format

## 3.0.0-beta.3

### Patch Changes

- Fix CSS issues

## 3.0.0-beta.2

### Patch Changes

- Refactor in type definitions

## 3.0.0-beta.1

### Patch Changes

- Fix bug in HTML video format plugin

## 3.0.0-beta.0

### Major Changes

- paella-core 3 pre release
## 2.12.16

### Patch Changes

- Fix issues in main error message

## 2.12.15

### Patch Changes

- Fix bug in frame preview

## 2.12.14

### Patch Changes

- Fix bug in preview image

## 2.12.13

### Patch Changes

- Update the WebVTT parser to use webvtt-parser library

## 2.12.12

### Patch Changes

- Fix bug loading custom styles

## 2.12.11

### Patch Changes

- Fix XSS error in captions

## 2.12.10

### Patch Changes

- Bug fixed in plugin naming

## 2.12.9

### Patch Changes

- Bug fixed in audio only videos

## 2.12.8

### Patch Changes

- Bug fixed in video container height size

## 2.12.7

### Patch Changes

- Fix issue in CSS

## 2.12.6

### Patch Changes

- Bug fixed checking plugin types when the plugin is defined outside paella-core package

## 2.12.5

### Patch Changes

- Bug fixed in preferences

## 2.12.4

### Patch Changes

- Fix some TypeScript issues
- 04a0578: Fix some TypeScript types

## 2.12.3

### Patch Changes

- Bug fixed merging versions

## 2.12.2

### Patch Changes

- 96f38af: Refactor Skin class to remove unnecessary type assertions and improve code clarity
- Improvements in type definitions

## 2.12.1

### Patch Changes

- Bug fixed in CSS variables in small screens

## 2.12.0

### Minor Changes

- New CSS variables added to customize mobile styles

## 2.11.4

### Patch Changes

- The library's code base is now TypeScript.

## 2.11.3

### Patch Changes

- Bug fixed in loadStyle function

## 2.11.2

### Patch Changes

- Bug fixed loading skin

## 2.11.1

### Patch Changes

- Merge changes

## 2.11.0

### Minor Changes

- Now the config.json supports dictionaries

## 2.10.4

### Patch Changes

- The pop up buttons now are highlighted when the pop up is open

## 2.10.3

### Patch Changes

- 24b5ea4: Add localization strings

## 2.10.2

### Patch Changes

- Improvements and bug fixes in localization and other UI texts
- 4fffc95: Update localization
- e1abbca: Update localization

## 2.10.1

### Patch Changes

- New localization strings added

## 2.10.0

### Minor Changes

- Now the timeline image in video manifest can contain a base64 image

## 2.9.9

### Patch Changes

- Duplicated plugin removed from plugins export

## 2.9.8

### Patch Changes

- Type definition updated to export missing plugins

## 2.9.7

### Patch Changes

- fdb1e95: Fix TS types

## 2.9.6

### Patch Changes

- Merge conflict fixed in paella-core package

## 2.9.5

### Patch Changes

- Minor fixes in typescript definition file

## 2.9.4

### Patch Changes

- Bug fixed in TypeScript definition file
- Some TypeScript types updated

## 2.9.3

### Patch Changes

- 6d5d3d0: Add scrollbar styles to use CSS variables for consistency and maintainability

  New CSS vars:
  --scrollbar-width: 8px;
  --scrollbar-height: 8px;
  --scrollbar-track-color: var(--secondary-bg-color-hover, transparent);
  --scrollbar-track-border-radius: var(--popup-item-border-radius, 8px);
  --scrollbar-thumb-color: var(--highlight-bg-color);
  --scrollbar-thumb-color-hover: var(--highlight-bg-color-hover);
  --scrollbar-thumb-border-radius: var(--popup-item-border-radius, 8px);

## 2.9.2

### Patch Changes

- f7aa0cf: Fix Typescript types

## 2.9.1

### Patch Changes

- Improvements in CSS class naming

## 2.9.0

### Minor Changes

- 6eabffd: Add TableInfoPopUpPlugin class

## 2.8.3

### Patch Changes

- Minor CSS issues fixed in menu item buttons

## 2.8.2

### Patch Changes

- Bug fixed downloading timeline from external server. Bug fixed in stylesheets

## 2.8.1

### Patch Changes

- Improvements in CSS

## 2.8.0

### Minor Changes

- New ButtonPlugin API to create button plugins with anchor instead of button element

## 2.7.0

### Minor Changes

- 1389118: Improvements in CSS variables relating to SVG icons
- 417f077: New plugin API added: preload

## 2.6.0

### Minor Changes

- 6454b85: New CSS variables to control Video Container Message styles

## 2.5.0

### Patch Changes

- New API: timeline images
- Improvements and bug fixes in video container message API.
- Changes in typescript types (Plugins)

## 2.4.1

### Minor Changes

- Adjust the direction of the buttons in the menu and add a right chevron icon to the PopUpButton plugins.
- Add aria-label to back button in popups.
- New CSS variables added to customize menu items.

## 2.4.0

### Patch Changes

- Add the `name` property to the group buttons, just like the playbar buttons have.
- New feature: chapters. See documentation on video manifest for more information.

## 2.3.3

### Minor Changes

- Changes to TypeScript type files
- New custom icon added to configure the loader: `@asicupv/paella-core`, `LoaderIcon`

## 2.3.2

### Minor Changes

- Fixed a bug loading icons in button group configuration. Now the `icon` attribute in button groups accepts absolute paths and SVG code.

## 2.3.1

### Minor Changes

- Fixed minor bugs in TypeScript definitions

## 2.3.0

### Patch Changes

- New API to get help strings from ButtonPlugin and CanvasButtonPlugin

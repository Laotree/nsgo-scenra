# 3D models

A design holds a 3D object as a `model` element naming a source file of `assets/`, and Scenra draws it in place by linking [Kiln](https://github.com/nsgo-dev/headless-kiln) as a Go library. An agent makes one by writing files, as it makes designs.

This is the agreed design, not yet built: [#86](https://github.com/nsgo-dev/nsgo-scenra/issues/86), [#87](https://github.com/nsgo-dev/nsgo-scenra/issues/87) and [#88](https://github.com/nsgo-dev/nsgo-scenra/issues/88) build it. Until then agents run Kiln's command line, as [Editor](editor.md#agents-and-the-server) says.

## Why a library

- The files stay the only channel between the user and the agent. A command line makes pictures that go stale once their source changes, and a new angle needs a new render.
- An MCP server of Kiln's would still ship a second executable and still hand designs finished pictures.
- Simple solids written in the `.scenra` file itself would repeat Kiln in a smaller form, and make only simple shapes.

## Boundaries

- Kiln owns the source formats, their checks and references, building, and the component that shows a model, so other NSGo apps use the same one.
- `flowfile` knows only the element and where its file lies, never what the file holds.
- `scenraview` draws models through an interface its host gives and never imports Kiln, so apps embedding it do not carry a 3D engine. `cmd/scenra` implements that interface with Kiln.
- Sources are files of `assets/` beside the pictures. What is built from them is a cache of the app's, never part of the project.

## Drawing

- A model at rest is a still picture, and goes live only while it spins or the user turns it. A folder may show many models, and each live one holds a GPU surface.
- Drawings that do not play, such as thumbnails and rendered PNGs, show the same still picture, so a model needs no poster.
- Models build in the background, as building takes from milliseconds for a part to over half a minute for a detailed sculpt. A draft shows first, and the last good model stays when a build fails.
- A model depends on the files its source uses, so a change to any of them draws it again.

## Making models

- A skill of its own teaches modelling and carries the format references, generated from the linked Kiln so they cannot disagree with it.
- The editor's server reports each source's problems by line and renders a model from several angles, since an agent cannot see the canvas.
- The user turns a model on the canvas, which saves its angle in the design. Its shape is the agent's to change, as Scenra has no modelling tools.
- Sprite sheets, turntable clips and comparing a model with a reference picture stay out, as they serve exports rather than designs.

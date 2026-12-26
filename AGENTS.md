# Jumpfolk game template

The runnable game is index.html. It uses plain JavaScript and a Canvas 2D context. Open it directly or serve the repository root over HTTP. No installation or build is needed for gameplay.

- The reset function places collectibles and hazards. The input and update functions own movement, collisions and abilities.
- Character assets are local under skills/jumpfolk/assets/v1/{zippli,puddlum,glimkit}/. Each character.json describes the frame grid, pivot, file hashes and animation timing. Character design, motion and game code are CC0-1.0. The local skill includes optional engine notes.
- examples/star-sprint.html is an independent, single-file copy of the original example. Change index.html for a new game. The source directory contains optional tools for rebuilding the artwork.
- For changes to this runner, check keyboard and touch play, all three characters, scoring, losing and restarting. For a new game, use its own controls and goals.

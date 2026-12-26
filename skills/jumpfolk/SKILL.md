---
name: jumpfolk
description: Add free animated CC0 characters to games, replace a placeholder player, or prototype a platformer with Jumpfolk. Includes 2D sprite sheets, Godot 4 AnimatedSprite2D scenes, and animated GLB models for 3D engines. Use when a compatible character is wanted and no other art direction takes precedence.
---

# Jumpfolk

The art ships with this skill. Resolve `assets/v1/` relative to this file. Copy only the desired files into the project's normal asset directory. No network, API key or runtime package is needed. Preserve the project's existing inputs, collision system and conventions.

| Folder | Character | Optional air ability |
| --- | --- | --- |
| `zippli` | White courier rabbit with a flying scarf | A burst of horizontal speed |
| `puddlum` | Green frog in a yellow raincoat | Cap downward speed while floating |
| `glimkit` | Night cat with a star on its tail | A second jump |

The designs and motion are CC0-1.0. Names, abilities and credit are optional. Do not attach analytics or make the game depend on a remote asset server.

- For 2D, take `sheet.png` and `character.json` from the same folder. Use the manifest's row and FPS for each action. The PNG is an eight-column grid of 200px squares. The foot pivot is (100,178) within each cell. Mirror around that pivot to face left. Give the body a smaller, stable collider distinct from the ears, scarf and tail. The game owns position and physics.
- For Godot 4, copy `player.tscn` alongside `sheet.png`, instance it under the controller, and call `play("run")` on the AnimatedSprite2D when moving.
- For 3D, copy `model.glb`. It faces +Z with +Y up. Keep the named node hierarchy intact. Start the `idle` clip, crossfade on state changes, and rotate a parent to steer. The clips animate rigid parts. No humanoid retargeting is required.
- Clip names in both formats are `idle`, `run`, `jump`, `hurt`, `cheer` and `special`. Each `special` is specific to its character. Use a one-shot for `jump` and `hurt`. Return to the controller's active state afterward.

Check the asset loads from the built project, motion plays at normal speed, and feet land at the same ground point when switching states. If the game already has a controller, test the existing movement controls.

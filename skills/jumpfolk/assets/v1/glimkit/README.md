# Glimkit

An ink purple cat with little fangs, a violet cape and a golden star at the end of its tail. Glimkit stole a star to use as a night-light. Now the whole sky is looking for it.

**Double jump**. Jump a second time in midair. Try it in [Star Sprint](https://jumpfolk.newvideocreator.chatgpt.site/?play=glimkit).

## Starter idea

Climb a moonlit bell tower to put a missing star back in the sky before dawn.

## Files

- **model.glb** is a self-contained, node-animated glTF 2.0 model facing +Z, with +Y up. Play idle on spawn. Move a parent node through your game world. Keep the named child nodes and their local transforms intact.
- **sheet.png** is a 1600 × 1200 transparent sprite sheet. Cells are 200 × 200, eight across. Draw each cell with its foot pivot (100, 178) at your player's feet. Mirror horizontally around that anchor for leftward movement. Use a gameplay collider independent of the art.
- **player.tscn** is a Godot 4 AnimatedSprite2D scene. Leave it next to sheet.png inside your project. Instance the scene as a child of your controller. The pivot is set for you.
- **portrait.webp** is a transparent portrait for select screens and avatars.
- **character.json** contains the clip map and file digests.

| Clip | Row (zero based) | Frames | FPS | Loop |
| --- | --- | --- | --- | --- |
| idle | 0 | 8 | 5 | Yes |
| run | 1 | 8 | 12 | Yes |
| jump | 2 | 8 | 12 | No |
| hurt | 3 | 8 | 14 | No |
| cheer | 4 | 8 | 9 | Yes |
| special | 5 | 8 | 12 | Yes |

The engine supplies the jump arc. The special animation is cosmetic. Apply its effect in your game logic.

## Rights

The designer dedicates any copyright and related rights held in this character, its story, model, animation, artwork and included example code to the public under [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/). See CC0.txt. Commercial use, changes, redistribution and merchandise are welcome. Credit is optional. No trademark rights or endorsement are granted. Provided as is.

These assets were made with AI-assisted code, procedural geometry and Blender rendering. No borrowed character art or motion captures. Release 1.0.0.

[Jumpfolk](https://jumpfolk.newvideocreator.chatgpt.site/glimkit/) · [Source and examples](https://github.com/micahstone20/jumpfolk)

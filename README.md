# Jumpfolk · Free animated game characters

**[Play Star Sprint](https://jumpfolk.newvideocreator.chatgpt.site/?play=zippli)** · [Character browser](https://jumpfolk.newvideocreator.chatgpt.site/) · [Get the complete pack](https://github.com/micahstone20/jumpfolk/releases/download/v1.0.0/jumpfolk.zip) · [JSON catalog](./catalog.json)

**Make your own character** in [Jumpfolk Studio](https://jumpfolk-studio.newvideocreator.chatgpt.site/). Export editable source and sprites, opt into CC0, or [use your design in your own game](https://jumpfolk-studio.newvideocreator.chatgpt.site/#mine). The [developer template and agent skill](https://github.com/micahstone20/jumpfolk-player) use a separate portable character format.

[![Zippli, Puddlum and Glimkit running and using their abilities](./jumpfolk.gif)](https://jumpfolk.newvideocreator.chatgpt.site/)

Three 3D models, three transparent sprite sheets, six moves per character and a tiny game to remix. **CC0 1.0.** Commercial games, changes, redistribution and toys are welcome. No credit required.

| Character | Try this | Download |
| --- | --- | --- |
| [Zippli](https://jumpfolk.newvideocreator.chatgpt.site/zippli/) · rabbit | Air dash. Start a rooftop delivery route. Deliver three letters before the last light goes out. | [ZIP](https://github.com/micahstone20/jumpfolk/releases/download/v1.0.0/zippli.zip) · [Files](./skills/jumpfolk/assets/v1/zippli/) |
| [Puddlum](https://jumpfolk.newvideocreator.chatgpt.site/puddlum/) · frog | Bubble glide. Glide from leaf to leaf and catch stray rain to bring a rooftop garden back to life. | [ZIP](https://github.com/micahstone20/jumpfolk/releases/download/v1.0.0/puddlum.zip) · [Files](./skills/jumpfolk/assets/v1/puddlum/) |
| [Glimkit](https://jumpfolk.newvideocreator.chatgpt.site/glimkit/) · cat | Double jump. Climb a moonlit bell tower to put a missing star back in the sky before dawn. | [ZIP](https://github.com/micahstone20/jumpfolk/releases/download/v1.0.0/glimkit.zip) · [Files](./skills/jumpfolk/assets/v1/glimkit/) |

## Start from a game

[Create a new game repository](https://github.com/micahstone20/jumpfolk/generate) from this template. Open index.html directly, or give that file to a coding agent. It loads the included artwork from disk. No install needed.

Download [star-sprint.html](https://github.com/micahstone20/jumpfolk/releases/download/v1.0.0/star-sprint.html) and open it in a browser. Tap or press Space to start, jump, then trigger a special in midair. Edit the HTML to remix the game. No server or build required.

## Use a coding agent

On the [site](https://jumpfolk.newvideocreator.chatgpt.site/), select 2D or 3D and choose **Copy prompt**. For a reusable offline library, inspect the [skill](./skills/jumpfolk/SKILL.md) and install it into your project.

    npx skills add micahstone20/jumpfolk --skill jumpfolk

Try “Use Jumpfolk to make a 2D delivery game with Zippli. Let me air dash over missing rooftops and deliver the last letter before sunset.”

## Engine notes

- **Canvas, Phaser or PixiJS**. Each sheet is an 8 × 6 grid. Use 200 × 200 cells. Anchor at (100,178) or (0.5,0.89). Mirror X to face left. Rows in order are idle, run, jump, hurt, cheer and special. Check character.json for FPS.
- **Godot 4**. Put player.tscn next to sheet.png, then instance the AnimatedSprite2D scene. Place it under your physics controller.
- **Three.js, Godot 3D or another glTF loader**. Load model.glb, select the named animation and keep the node hierarchy. The character faces +Z and stands on the XZ plane. Use your controller for movement.
- **Other tools**. [Catalog](./catalog.json) and [per-character manifests](https://raw.githubusercontent.com/micahstone20/jumpfolk/v1.0.0/skills/jumpfolk/assets/v1/zippli/character.json) with pinned URLs, sizes, timing, pivots and SHA-256 digests.

## Remix and share

[Source for geometry and rendering](./source/) · [Show us your game](https://github.com/micahstone20/jumpfolk/issues/new?template=showcase.yml) · [Browse shared games](https://github.com/micahstone20/jumpfolk/issues?q=is%3Aissue+%22%5BGame%5D%22+in%3Atitle)

Geometry, poses and motion were created with AI-assisted code. Blender rendered the 2D art directly from the models. No third-party character art or motion capture.

To the extent we hold copyright or related rights, we dedicate these characters and original files to the public under [CC0 1.0 Universal](./LICENSE). No endorsement, patent or trademark rights are granted. Third-party tools keep their own terms.

# Make your own cast

The three characters start as geometry in [models.mjs](models.mjs). Set the colors near the top or edit the functions named after the individual characters. The pose function drives the animation clips.

From this directory, install Node.js 22+ and run these commands.

    npm install
    node models.mjs

The binary glTF files go into dist/v1/. The separate .cache/ models have a single baking timeline instead of gameplay clips. To render transparent PNGs and the portrait from them, use the following commands.

    python3.11 -m venv .venv
    .venv/bin/python -m pip install -r requirements.txt
    .venv/bin/python studio.py 1000 0 48
    node sheets.mjs

The first number is portrait resolution. The last two numbers select the inclusive render range. Index 0 is the portrait and 1 through 48 are the sprite cells. To regenerate just one character, append its lowercase ID to the Python command. The sheet builder expects all three sets.

Look at .cache/*-check.png before publishing a variant. Keep generous margins around flying ears, scarves and tails. Keep the feet at (100,178) across all cells. If you modify the assets, regenerate any manifest digests before redistributing your files. Blender, Three.js, Sharp and their dependencies keep their own licenses.

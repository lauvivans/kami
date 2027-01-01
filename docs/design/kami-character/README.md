# Kami, the character

Kami is a woman having coffee at her table. She is an original character, drawn in code for this project, and replaces the third-party stickers used before.

## Character sheet

- **Hair:** long, straight, almost black, parted in the middle.
- **Face:** brown skin, soft red cheeks, small features. Eyes closed, open or looking down.
- **Clothes:** blue sweater with a high collar and round yellow earrings. They don't change between scenes.
- **Mood:** calm and warm. She smiles, with the mouth closed or open.
- **Hands:** five fingers. When she holds something, four show and the thumb is behind it.
- **Setting:** a plain cream background and a wooden table. No coffee beans, plants or patterns behind her.
- **Line:** flat shapes without an outline, with slightly rough edges and a light grain, like a print.

The colors are the constants at the top of `kami.mjs`.

## Scenes

Every scene is a coffee moment: `mug`, `sip`, `moka`, `latte`, `pour`, `two`, `press`, `togo`, `laptop`, `tower`, `book`, `cake` and `iced`. This site and the template use `mug`.

## Files

- `kami.mjs`: the drawing, with no dependencies. `icon(name)` returns a scene as an SVG tile, `scenes` has the drawings without the tile, and `textured()` adds the rough edges and the grain to any composition. `recolor()` changes the hair and skin of an SVG, for a portfolio that wants its own version of her.
- `render.mjs`: writes the `mug` icon to `public/`, `template/public/` and the library's default icons. It needs `sharp`, which isn't a dependency of the project:

```sh
npm install --no-save sharp@0.35.5
node docs/design/kami-character/render.mjs
```

The icons are PNG because the texture uses SVG filters, which are slow to draw and differ a little between browsers.

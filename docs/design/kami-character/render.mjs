// Renders the mug scene over the page icon of the site, the template and the library.
import { Buffer } from "node:buffer";
import { writeFileSync } from "node:fs";
import sharp from "sharp";
import { icon } from "./kami.mjs";

const png = await sharp(Buffer.from(icon("mug")), { density: 144 })
  .resize(512, 512)
  .png({ palette: true })
  .toBuffer();
for (const file of [
  "public/icons/page-example.png",
  "template/public/icons/page-example.png",
  "packages/core/assets/img/default-icons/eating.png",
])
  writeFileSync(`${import.meta.dirname}/../../../${file}`, png);

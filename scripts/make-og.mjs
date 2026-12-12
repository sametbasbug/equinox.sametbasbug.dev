/**
 * Static social share artwork, using the same dawn artwork as the opening.
 * Run npm run og after changing the visual identity or the site tagline.
 */
import { readFile, writeFile } from "node:fs/promises";
import satori from "satori";
import sharp from "sharp";
import subsetFont from "subset-font";
import { gates, numberWord } from "../src/data/equinox.ts";

const width = 1200;
const height = 630;
const line = numberWord(gates.length) + " kapı, tek eşik.";
const label = "TASARIM / TEKNOLOJİ / YAYIN";
const domain = "equinox.sametbasbug.dev";
const text = "Equinox " + line + " " + label + " " + domain;
const font = async (family, filename, subset, axes) => Buffer.from(
  await subsetFont(
    await readFile(new URL("../node_modules/@fontsource-variable/" + family + "/files/" + filename.replace("%", subset), import.meta.url)),
    text,
    { targetFormat: "sfnt", variationAxes: axes },
  ),
);
const fonts = [
  { name: "Display", data: await font("fraunces", "fraunces-%-opsz-normal.woff2", "latin", { opsz: 144, wght: 400 }), weight: 400 },
  { name: "DisplayExt", data: await font("fraunces", "fraunces-%-opsz-normal.woff2", "latin-ext", { opsz: 144, wght: 400 }), weight: 400 },
  { name: "Body", data: await font("inter", "inter-%-wght-normal.woff2", "latin", { wght: 400 }), weight: 400 },
  { name: "BodyExt", data: await font("inter", "inter-%-wght-normal.woff2", "latin-ext", { wght: 400 }), weight: 400 },
];
const h = (type, style, children) => ({ type, props: { style, children } });
const body = "Body, BodyExt";
const typography = await satori(h("div", {
  width, height, display: "flex", flexDirection: "column", alignItems: "flex-start",
  justifyContent: "flex-start", padding: "82px 0 0 78px", color: "#fff4e3", fontFamily: body,
}, [
  h("div", { display: "flex", alignItems: "center", fontSize: 15, letterSpacing: 4, color: "#e4ae87" }, label),
  h("div", { display: "flex", fontFamily: "Display, DisplayExt", fontSize: 146, letterSpacing: -9, marginTop: 25 }, "Equinox"),
  h("div", { display: "flex", fontSize: 29, marginTop: 17, color: "#f0ded9", fontFamily: body }, line),
  h("div", { display: "flex", position: "absolute", left: 78, bottom: 55, fontSize: 16, letterSpacing: 2, color: "#c4bbd0" }, domain),
]), { width, height, fonts });
const light = new URL("../public/threshold/dawn.webp", import.meta.url);
const overlay = Buffer.from(
  '<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="shade"><stop stop-color="#08090e" stop-opacity=".96"/><stop offset=".4" stop-color="#08090e" stop-opacity=".77"/><stop offset=".74" stop-color="#08090e" stop-opacity=".12"/><stop offset="1" stop-color="#08090e" stop-opacity="0"/></linearGradient></defs><rect width="1200" height="630" fill="url(#shade)"/><path d="M78 535H225" stroke="#c68f69" stroke-opacity=".65"/><path d="M52 58h26M52 58v26M1148 58h-26m26 0v26M52 572h26m-26 0v-26m1096 26h-26m26 0v-26" stroke="#f5d3b3" stroke-opacity=".31" fill="none"/></svg>',
);
const base = await sharp(await readFile(light)).resize(width, height, { fit: "cover", position: "centre" }).toBuffer();
const disc = await sharp(await readFile(new URL("../public/threshold/moon.webp", import.meta.url))).resize(520, 520).png().toBuffer();
const out = await sharp(base)
  .composite([{ input: disc, left: 592, top: 8 }, { input: overlay }, { input: Buffer.from(typography) }])
  .png({ compressionLevel: 9, palette: true, colours: 256 }).toBuffer();
await writeFile(new URL("../public/og.png", import.meta.url), out);
console.log("Equinox social card · " + width + "×" + height + " · " + out.byteLength + " bytes");

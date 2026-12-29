// Check one image with the Veriflied API (Node 18 or newer).
//
//   export VERIFLIED_URL=...   # shown at https://www.veriflied.dk/en/developers
//   export VERIFLIED_KEY=...
//   node check_image.mjs photo.jpg
import { readFile } from "node:fs/promises";
import { basename } from "node:path";

const MEANING = { AI_GENERATED: "Signs of AI", REAL: "No clear signs of AI", PROBABLY_REAL: "No clear signs of AI" };

const path = process.argv[2];
if (!path) {
  console.error("usage: node check_image.mjs <image>");
  process.exit(1);
}

const form = new FormData();
form.append("image", new Blob([await readFile(path)]), basename(path));

const res = await fetch(process.env.VERIFLIED_URL.replace(/\/+$/, "") + "/customer/v1/predict", {
  method: "POST",
  headers: { "X-API-Key": process.env.VERIFLIED_KEY },
  body: form,
});
if (!res.ok) {
  console.error("Request failed:", res.status);
  process.exit(1);
}
const band = (await res.json()).predictions[0].display.band;
console.log(MEANING[band] ?? band);

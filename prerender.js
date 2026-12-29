import { readFile, rm, writeFile } from "node:fs/promises";
import { render } from "./.ssr/entry-server.js";

const page = "build/index.html";
const html = await readFile(page, "utf8");
await writeFile(page, html.replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`));
await rm(".ssr", { recursive: true });

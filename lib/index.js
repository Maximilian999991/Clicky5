/* eslint-disable no-undef */

const version = "3.12.2026";
const arg = new URL(import.meta.url).searchParams.get("main");

import { createCanvas, getMyCtx } from "./canvas.js";
import { Keyboard } from "./keyboard.js";
import { Mouse } from "./mouse.js";
import * as std from "./std.js";

async function renderError(ctx, title, text) {
	console.error(text);
	while (true) {
		const [width, height] = ctx.size();
		const size = Math.min(width, height) / 50;

		ctx.fillRect([0, 0], [width, height], { color: "rgb(0, 0, 0)" });
		ctx.drawText([size, size], title, { size, align: "left", baseline: "top" }, { color: "rgb(255, 0, 0)" });
		ctx.drawText([size, size * 2], String(text), {}, { color: "rgb(255, 0, 0)" });

		await ctx.render();
	}
}

(function main() {
	const b = document.body.style;
	b.margin = 0;
	b.padding = 0;
	b.overflow = "hidden";
	b.backgroundColor = "black";

	const canvas = createCanvas();
	const ctx = canvas.getContext("2d");
	/** @type {import('./index.d.ts').MyCtx} */
	const myctx = getMyCtx(ctx);

	let doRender = true;
	(async function () {
		while (doRender) {
			const [width, height] = myctx.size();
			myctx.fillRect([0, 0], [width, height], { color: "rgb(0, 0, 0)" });
			await myctx.render();
		}
	})();

	try {
		const keyboard = new Keyboard();
		const mouse = new Mouse();

		Object.assign(window, {
			LibVersion: version,
			myctx,
			keyboard,
			mouse,
			...std,
		});

		if (arg === "no") return (doRender = false);

		(async function extern() {
			const res = await window.fetch("./out/main.js");
			if (!res.ok) {
				doRender = false;
				await renderError(myctx, "Network Error", `(${res.status}) ${res.statusText}`);
				return;
			}

			let content = await res.text();
			doRender = false;

			await (async function run() {
				const mainAttr = arg || "./out/main.js";
				const baseDir = mainAttr.endsWith("/") ? mainAttr : mainAttr.slice(0, mainAttr.lastIndexOf("/") + 1);
				const baseUrl = new URL(baseDir, window.location.href).href;
				const entryFile = mainAttr.endsWith("/")
					? "main.js"
					: mainAttr.slice(mainAttr.lastIndexOf("/") + 1) || "main.js";

				content = content
					.replace(/(from\s+["'])\.\/([^"']+)["']/g, `$1${baseUrl}$2"`)
					.replace(/(import\s+["'])\.\/([^"']+)["']/g, `$1${baseUrl}$2"`)
					.replace(/(export\s+[\s\S]*?from\s+["'])\.\/([^"']+)["']/g, `$1${baseUrl}$2"`)
					.replace(/\/\/# sourceMappingURL=(.+)/g, `//# sourceMappingURL=${baseUrl}${entryFile}.map`);
				content += `\n//# sourceURL=${baseUrl}${entryFile}`;

				const blob = new Blob([content], { type: "application/javascript" });
				const blobUrl = URL.createObjectURL(blob);

				try {
					const userModule = await import(blobUrl);
					if (typeof userModule.default === "function") {
						await userModule.default(window.__APP_ARGS__);
					}
				} finally {
					URL.revokeObjectURL(blobUrl);
					delete window.__APP_ARGS__;
				}
			})();
		})();
	} catch (err) {
		doRender = false;
		renderError(myctx, "Intern Error", err);
	}
})();

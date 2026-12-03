import type { MyCtx, Keyboard, Mouse } from "../lib/index.d.ts";
import type * as std from "../lib/std.d.ts";

declare global {
	const LibVersion: string;

	const myctx: MyCtx;
	const keyboard: Keyboard;
	const mouse: Mouse;

	type Vec2 = std.Vec2;
	const Vec2: typeof std.Vec2;

	const degToReg: typeof std.degToReg;
	const regToDeg: typeof std.regToDeg;
	const sin: typeof std.sin;
	const cos: typeof std.cos;
	const clamp: typeof std.clamp;
	const floor: typeof std.floor;
	const ceil: typeof std.ceil;
	const atan2: typeof std.atan2;
}

export {};

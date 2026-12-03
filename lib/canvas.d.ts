type vec2 = { x: number; y: number } | [number?, number?];

export interface MyCtx {
	fillStyle: string;
	strokeStyle: string;

	width: () => number;
	height: () => number;
	size: () => [number, number];
	size2: () => [number, number];

	ctx: CanvasRenderingContext2D;

	stroke: (color: string) => void;
	fill: (color: string) => void;
	clear: (color?: string) => void;
	render: ((fn?: () => void) => void) | (() => Promise<void>);

	fillRect: (
		pos: vec2,
		size: vec2,
		optinons?: {
			color?: string;
			outline?: {
				color: string;
				width: number;
			};
		},
	) => void;
	strokeRect: (pos: vec2, size: vec2, optinons?: { width?: number; color?: string }) => void;

	strokeLines: (poss: vec2[], optinons?: { width?: number; color?: string; closePath?: boolean }) => void;
	fillLines: (
		poss: vec2[],
		optinons?: {
			color?: string;
			outline?: {
				color: string;
				width: number;
			};
		},
	) => void;

	strokeLine: (start: vec2, ende: vec2, optinons?: { width?: number; color?: string }) => void;
	drawText: (
		pos: vec2,
		text: string,
		optinonsText?: {
			size?: number;
			family?: string;
			align?: CanvasTextAlign;
			baseline?: CanvasTextBaseline;
		},
		optinons?: {
			color?: string;
			outline?: {
				color: string;
				width: number;
			};
		},
	) => void;
	measureText: (
		text: string,
		optinons?: {
			size?: number;
			family?: string;
		},
	) => [number, number];
}

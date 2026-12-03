type IVec2 = number | [number, number] | { x: number; y: number } | Vec2;

export class Vec2 {
	x: number;
	y: number;

	constructor();
	constructor(v: number);
	constructor(x: number, y: number);
	constructor(x: [number, number]);
	constructor(vec: Vec2);

	add(v: IVec2): Vec2;
	add(x: number, y: number): Vec2;
	sub(v: IVec2): Vec2;
	sub(x: number, y: number): Vec2;
	mul(v: IVec2): Vec2;
	mul(x: number, y: number): Vec2;
	div(v: IVec2): Vec2;
	div(x: number, y: number): Vec2;

	length(): number;
	normalize(): Vec2;

	get right(): Vec2;
	get left(): Vec2;

	dot(v: IVec2): number;
	dot(x: number, y: number): number;

	isNaN(): boolean;
	set(v: IVec2): void;
	set(x: number, y: number): void;
}

export const degToReg: number;
export const regToDeg: number;

export function sin(deg: number): number;
export function cos(deg: number): number;
export function atan2(x: number, y: number): number;
export function clamp(v: number, min: number, max: number): number;
export function floor(v: number): number;
export function ceil(v: number): number;
export function lerp(start: number, ende: number, time: number): number;
export function random(start: number, ende: number): number;

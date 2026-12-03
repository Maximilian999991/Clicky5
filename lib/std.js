/**
 * @returns {Array}
 */
function to2Array(x, y) {
	if (x === undefined) x = [0, 0];
	if (y !== undefined) x = [x, y];
	if (typeof x == "number") x = [x, x];
	if (!Array.isArray(x)) x = [x.x, x.y];
	if (x.length < 2) x.push(0, 0);
	return x;
}

export class Vec2 {
	constructor(v, y) {
		v = to2Array(v, y);
		this.x = v[0];
		this.y = v[1];
	}

	add(v, y) {
		v = to2Array(v, y);
		return new Vec2(this.x + v[0], this.y + v[1]);
	}
	sub(v, y) {
		v = to2Array(v, y);
		return new Vec2(this.x - v[0], this.y - v[1]);
	}
	mul(v, y) {
		v = to2Array(v, y);
		return new Vec2(this.x * v[0], this.y * v[1]);
	}
	div(v, y) {
		v = to2Array(v, y);
		return new Vec2(this.x / v[0], this.y / v[1]);
	}

	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y);
	}
	normalize() {
		const len = this.length();
		if (len === 0) {
			return new Vec2(0, 0);
		}
		return new Vec2(this.x / len, this.y / len);
	}

	get right() {
		const angle = Math.atan2(this.y, this.x) - Math.PI / 2;
		return new Vec2(Math.cos(angle), Math.sin(angle));
	}
	get left() {
		const angle = Math.atan2(this.y, this.x) + Math.PI / 2;
		return new Vec2(Math.cos(angle), Math.sin(angle));
	}

	dot(v, y) {
		v = to2Array(v, y);
		return this.x * v[0] + this.y * v[1];
	}

	isNaN() {
		return Number.isNaN(this.x) || Number.isNaN(this.y);
	}
	set(v, y) {
		v = to2Array(v, y);
		this.x = v[0] ?? this.x;
		this.y = y[1] ?? this.y;
	}
}

export const degToRad = Math.PI / 180;
export const radToDeg = 180 / Math.PI;

export function sin(deg) {
	return Math.sin(deg * degToRad);
}
export function cos(deg) {
	return Math.cos(deg * degToRad);
}

export function atan2(v, y) {
	v = to2Array(v, y);
	return Math.atan2(v[0], v[1]) * radToDeg;
}

export function clamp(v, min = 0, max = 1) {
	return Math.max(min, Math.min(max, v));
}
export function floor(v) {
	return Math.floor(v);
}
export function ceil(v) {
	return Math.ceil(v);
}

export function lerp(start, ende, time) {
	time = clamp(time, 0, 1);
	return start + time * (ende - start);
}
export function random(start = 0, ende = 1) {
	return start + Math.random() * (ende - start);
}

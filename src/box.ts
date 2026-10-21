export function getColor(t: number, gamma: number = 2.2): string {
	t = Math.round(Math.pow(clamp(t, 0, 1), gamma) * 255);
	return "rgb(" + t + "," + t + "," + t + ")";
}
export const transparent = "transparent";

export class SimpleBox {
	pos: vec2 = new vec2(0, 0);
	size: vec2 = new vec2(0, 0);

	color?: string;

	smoothPos: vec2 = new vec2(myctx.width() * 0.5, myctx.height() * 0.5);
	velocityPos: vec2 = new vec2(0, 0);
	smoothSize: vec2 = new vec2(0, 0);
	velocitySize: vec2 = new vec2(0, 0);

	constructor(color?: string) {
		this.color = color;
	}

	render(dt: number) {
		myctx.fillRect(this.smoothPos, this.smoothSize, { color: this.color });

		this.smoothPos = this.smoothPos.add(this.velocityPos.mul(dt * 100));
		this.velocityPos = this.velocityPos.add(this.pos.sub(this.smoothPos).sub(this.velocityPos.mul(10)).mul(dt));

		this.smoothSize = this.smoothSize.add(this.velocitySize.mul(dt * 100));
		this.velocitySize = this.velocitySize.add(
			this.size.sub(this.smoothSize).sub(this.velocitySize.mul(10)).mul(dt),
		);
	}
}

export class TextBox {
	pos: vec2 = new vec2(0, 0);
	size: vec2 = new vec2(0, 0);

	text: string = "";
	textSize: number = 10;

	color: string;
	background?: string;

	smoothPos: vec2 = new vec2(myctx.width() * 0.5, myctx.height() * 0.5);
	velocityPos: vec2 = new vec2(0, 0);
	smoothSize: vec2 = new vec2(0, 0);
	velocitySize: vec2 = new vec2(0, 0);
	smoothTextSize: number = 0;
	velocityTextSize: number = 0;

	constructor(textSize?: number, color?: string) {
		this.textSize = textSize ?? this.textSize;
		this.color = color ?? getColor(0.25);
	}

	render(dt: number) {
		if (this.background) myctx.fillRect(this.smoothPos, this.smoothSize, { color: this.background });

		if (this.smoothTextSize > 1)
			myctx.drawText(
				this.smoothPos.add(this.smoothSize.mul(0.5)),
				this.text,
				{ size: this.smoothTextSize, align: "center", baseline: "middle" },
				{ color: this.color },
			);

		this.smoothTextSize = this.smoothTextSize + this.velocityTextSize * (dt * 100);
		this.velocityTextSize =
			this.velocityTextSize + (this.textSize - this.smoothTextSize - this.velocityTextSize * 10) * dt;

		this.smoothPos = this.smoothPos.add(this.velocityPos.mul(dt * 100));
		this.velocityPos = this.velocityPos.add(this.pos.sub(this.smoothPos).sub(this.velocityPos.mul(10)).mul(dt));

		this.smoothSize = this.smoothSize.add(this.velocitySize.mul(dt * 100));
		this.velocitySize = this.velocitySize.add(
			this.size.sub(this.smoothSize).sub(this.velocitySize.mul(10)).mul(dt),
		);
	}
}

export class TextButton {
	pos: vec2 = new vec2(0, 0);
	size: vec2 = new vec2(0, 0);
	padding: vec2 = new vec2(10, 10);

	startClick: boolean = false;
	fn: {
		press?: () => void;
		pressed?: () => void;
	} = {};
	id: number[] = [];

	text: string = "";
	textSize: number = 10;

	color: string;
	background: string;

	smoothPos: vec2 = new vec2(myctx.width() * 0.5, myctx.height() * 0.5);
	velocityPos: vec2 = new vec2(0, 0);
	smoothSize: vec2 = new vec2(0, 0);
	velocitySize: vec2 = new vec2(0, 0);
	smoothTextSize: number = 0;
	velocityTextSize: number = 0;

	constructor({ textSize, color, background }: { textSize?: number; color?: string; background?: string } = {}) {
		this.textSize = textSize ?? this.textSize;
		this.color = color ?? getColor(0.25);
		this.background = background ?? getColor(0.75);

		this.id.push(
			mouse.addEvent("LeftDown", (event) => {
				if (
					Math.abs(mouse.pos.x + myctx.width() * 0.5 - this.pos.x - this.size.x * 0.5) < this.size.x * 0.5 &&
					Math.abs(mouse.pos.y + myctx.height() * 0.5 - this.pos.y - this.size.y * 0.5) < this.size.y * 0.5
				) {
					this.startClick = true;
					if (this.fn.press) this.fn.press();
				}
			}),
		);
		this.id.push(
			mouse.addEvent("LeftUp", (event) => {
				if (
					this.startClick &&
					Math.abs(mouse.pos.x + myctx.width() * 0.5 - this.pos.x - this.size.x * 0.5) < this.size.x * 0.5 &&
					Math.abs(mouse.pos.y + myctx.height() * 0.5 - this.pos.y - this.size.y * 0.5) < this.size.y * 0.5
				) {
					if (this.fn.pressed) this.fn.pressed();
				}
				this.startClick = false;
			}),
		);
	}

	render(dt: number) {
		myctx.fillRect(this.smoothPos, this.smoothSize, { color: this.background });

		if (this.smoothTextSize > 1) {
			myctx.drawText(
				this.smoothPos.add(this.smoothSize.mul(0.5)),
				this.text,
				{ size: this.smoothTextSize, align: "center", baseline: "middle" },
				{ color: this.color },
			);
		}

		this.smoothTextSize = this.smoothTextSize + this.velocityTextSize * (dt * 100);
		this.velocityTextSize =
			this.velocityTextSize + (this.textSize - this.smoothTextSize - this.velocityTextSize * 10) * dt;

		if (
			this.startClick
		) {
			this.smoothPos = this.smoothPos.add(this.velocityPos.mul(dt * 100));
			this.velocityPos = this.velocityPos.add(
				this.pos.add(this.padding).sub(this.smoothPos).sub(this.velocityPos.mul(10)).mul(dt),
			);

			this.smoothSize = this.smoothSize.add(this.velocitySize.mul(dt * 100));
			this.velocitySize = this.velocitySize.add(
				this.size.sub(this.padding.mul(2)).sub(this.smoothSize).sub(this.velocitySize.mul(10)).mul(dt),
			);
		} else {
			this.smoothPos = this.smoothPos.add(this.velocityPos.mul(dt * 100));
			this.velocityPos = this.velocityPos.add(this.pos.sub(this.smoothPos).sub(this.velocityPos.mul(10)).mul(dt));

			this.smoothSize = this.smoothSize.add(this.velocitySize.mul(dt * 100));
			this.velocitySize = this.velocitySize.add(
				this.size.sub(this.smoothSize).sub(this.velocitySize.mul(10)).mul(dt),
			);
		}
	}

	set onPress(fn: () => void) {
		this.fn.press = fn;
	}
	set onPressed(fn: () => void) {
		this.fn.pressed = fn;
	}

	destroy() {
		for (let i = 0; i < this.id.length; i++) {
			mouse.deleteEvent(this.id[i]);
		}
	}
}

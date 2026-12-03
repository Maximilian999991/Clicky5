import { Vec2 } from "./std.js";

export class Mouse {
	constructor() {
		this.pos = new Vec2();
		this.buttons = [];
		this.events = new Map();
		this.autoLock = false;
		this.contextmenu = false;

		document.addEventListener("click", () => {
			if (this.autoLock) this.lock = true;
		});

		document.addEventListener("mousemove", (event) => {
			const pos = new Vec2(event.clientX - window.innerWidth / 2, event.clientY - window.innerHeight / 2);
			const config = {
				pos: pos,
				vec: new Vec2(this.pos.x, this.pos.y).sub(pos),
				scroll: 0,
			};

			this.pos = pos;

			this.events.forEach((a, key) => {
				if (a.inputType !== "Move") return;
				a.fn(config, this);
			});
		});

		document.addEventListener(
			"wheel",
			(event) => {
				event.preventDefault();
				let deltaPx = event.deltaY;

				if (event.deltaMode === 1) {
					deltaPx *= 33;
				} else if (event.deltaMode === 2) {
					deltaPx *= window.innerHeight;
				}

				const config = { pos: this.pos, vec: new Vec2(), scroll: deltaPx };

				this.events.forEach((a, key) => {
					if (a.inputType !== "Scroll") return;
					a.fn(config, this);
				});
			},
			{ passive: false },
		);

		document.addEventListener(
			"mousedown",
			(event) => {
				const config = { pos: this.pos, vec: new Vec2(), scroll: 0 };

				let button;
				switch (event.button) {
					case 0:
						button = "Left";
						event.preventDefault();
						break;
					case 1:
						button = "Middle";
						if (!this.contextmenu) event.preventDefault();
						break;
					case 2:
						button = "Right";
						event.preventDefault();
						break;
					default:
						return;
				}

				const v = this.buttons.findIndex((v) => v === button);
				if (v === -1) {
					this.buttons.push(button);
				}

				this.events.forEach((a, key) => {
					if (a.inputType !== button + "Down") return;
					a.fn(config, this);
				});
			},
			{
				passive: false,
			},
		);

		document.addEventListener("mouseup", (event) => {
			const config = { pos: this.pos, vec: new Vec2(), scroll: 0 };

			let button;
			switch (event.button) {
				case 0:
					button = "Left";
					break;
				case 1:
					button = "Middle";
					break;
				case 2:
					button = "Right";
					break;
				default:
					return;
			}

			const index = this.buttons.findIndex((v) => v === button);
			if (index !== -1) {
				this.buttons.splice(index, 1);
			}

			this.events.forEach((a, key) => {
				if (a.inputType !== button + "Up") return;
				a.fn(config, this);
			});
		});

		document.addEventListener("contextmenu", (event) => {
			if (!this.contextmenu) event.preventDefault();
		});
	}

	addEvent(inputType, fn) {
		let id = 0;
		while (this.events.has(id)) id++;
		this.events.set(id, { inputType, fn });
		return id;
	}

	deleteEvent(id) {
		if (this.events.has(id)) this.events.delete(id);
	}

	set onLeftDown(callback) {
		this.addEvent("LeftDown", callback);
	}
	set onMiddleDown(callback) {
		this.addEvent("MiddleDown", callback);
	}
	set onRightDown(callback) {
		this.addEvent("RightDown", callback);
	}
	set onLeftUp(callback) {
		this.addEvent("LeftUp", callback);
	}
	set onMiddleUp(callback) {
		this.addEvent("MiddleUp", callback);
	}
	set onRightUp(callback) {
		this.addEvent("RightUp", callback);
	}
	set onScroll(callback) {
		this.addEvent("Scroll", callback);
	}
	set onMove(callback) {
		this.addEvent("Move", callback);
	}

	set lock(value = true) {
		if (value) document.body.requestPointerLock();
		else if (document.pointerLockElement) document.exitPointerLock();
	}
}

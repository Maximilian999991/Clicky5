export class Keyboard {
	constructor() {
		this.keys = [];
		this.events = new Map();

		document.addEventListener("keydown", (event) => {
			const index = this.keys.findIndex((k) => k === event.code);
			if (index === -1) {
				this.keys.push(event.code);
			}

			this.events.forEach((a, id) => {
				if (a.inputType !== "KeyDown") return;
				a.fn({ key: event.key, code: event.code }, this);
			});

			if (!event.repeat) {
				this.events.forEach((a, id) => {
					if (a.inputType !== "KeyPressed") return;
					a.fn({ key: event.key, code: event.code }, this);
				});
			}
		});

		document.addEventListener("keyup", (event) => {
			const index = this.keys.findIndex((k) => k === event.code);
			if (index !== -1) {
				this.keys.splice(index, 1);
			}

			this.events.forEach((a, id) => {
				if (a.inputType !== "KeyUp") return;
				a.fn({ key: event.key, code: event.code }, this);
			});
		});
	}

	check(code) {
		return this.keys.includes(code);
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

	set onKeyDown(callback) {
		this.addEvent("KeyDown", callback);
	}
	set onKeyPressed(callback) {
		this.addEvent("KeyPressed", callback);
	}
	set onKeyUp(callback) {
		this.addEvent("KeyUp", callback);
	}
}

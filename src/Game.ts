export class Game {
	coin: number = 0;

	upgrades: {
		multi: number;
	} = { multi: 1 };

	stats: {
		clicked: number;
	} = {
		clicked: 0,
	};

	constructor() {}

	clickPower() {
		return 1 * this.upgrades.multi;
	}
	click() {
		this.coin += this.clickPower();
		this.stats.clicked += 1;
	}

	save() {
		localStorage.setItem("save", this.toJSON());
	}
	load() {
		const save = localStorage.getItem("save");
		if (save) {
			this.fromJSON(save);
		}
	}

	toJSON(): string {
		return JSON.stringify({
			coin: this.coin,
			upgrades: this.upgrades,
			stats: this.stats,
		});
	}
	fromJSON(string: string): void {
		const data: Partial<any> = JSON.parse(string);
		Object.assign(this, data);
	}
}

export class Game {
    coin = 0;
    upgrades = { multi: 1 };
    stats = {
        clicked: 0,
    };
    constructor() { }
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
    toJSON() {
        return JSON.stringify({
            coin: this.coin,
            upgrades: this.upgrades,
            stats: this.stats,
        });
    }
    fromJSON(string) {
        const data = JSON.parse(string);
        Object.assign(this, data);
    }
}
//# sourceMappingURL=Game.js.map
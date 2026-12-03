import { SimpleBox, TextBox, getColor } from "./box.js";
import { Game } from "./Game.js";
import { TabBar } from "./TabBar.js";
import { Title } from "./Title.js";

let game: Game;
export class Home {
	background: SimpleBox = new SimpleBox(getColor(0.5));

	constructor(_game: Game) {
		game = _game;
	}

	update(tabbar: TabBar, title: Title) {
		const bg = this.background;
		const textSize = myctx.height() * 0.03;
		const padding = myctx.height() * 0.03;
		const t = Math.round(tabbar.t);

		bg.pos = new Vec2(myctx.width() * -t + padding, title.background.size.y + padding * 2);
		bg.size = new Vec2(
			myctx.width() - padding * 2,
			myctx.height() - title.background.size.y - tabbar.background.size.y - padding * 4,
		);
	}
	render(dt: number) {
		const bg = this.background;

		bg.render(dt);
	}
}

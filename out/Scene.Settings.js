import { SimpleBox, getColor } from "./box.js";
let game;
export class Home {
    background = new SimpleBox(getColor(0.5));
    constructor(_game) {
        game = _game;
    }
    update(tabbar, title) {
        const bg = this.background;
        const textSize = myctx.height() * 0.03;
        const padding = myctx.height() * 0.03;
        const t = Math.round(tabbar.t);
        bg.pos = new Vec2(myctx.width() * -t + padding, title.background.size.y + padding * 2);
        bg.size = new Vec2(myctx.width() - padding * 2, myctx.height() - title.background.size.y - tabbar.background.size.y - padding * 4);
    }
    render(dt) {
        const bg = this.background;
        bg.render(dt);
    }
}
//# sourceMappingURL=Scene.Settings.js.map
import { SimpleBox, TextBox, getColor } from "./box.js";
let game;
export class Home {
    background = new SimpleBox(getColor(0.5));
    text1 = new TextBox();
    text2 = new TextBox();
    texts = [];
    constructor(_game) {
        this.text1.text = "Click Me";
        game = _game;
        mouse.addEvent("LeftDown", (event) => {
            const bg = this.background;
            if (Math.abs(mouse.pos.x + myctx.width() * 0.5 - bg.pos.x - bg.size.x * 0.5) < bg.size.x * 0.5 &&
                Math.abs(mouse.pos.y + myctx.height() * 0.5 - bg.pos.y - bg.size.y * 0.5) < bg.size.y * 0.5) {
                const rvec = new vec2(Math.random() * 10 - 5, Math.random() * 10 - 5);
                this.background.velocityPos = this.background.velocityPos.add(rvec);
                this.background.velocitySize = this.background.velocitySize.sub(rvec.mul(rvec.normalize()));
                this.text1.velocityPos = this.text1.velocityPos.add(rvec);
                this.text2.velocityPos = this.text2.velocityPos.add(rvec);
                _game.click();
                const t = new TextBox();
                t.text = "+" + _game.clickPower();
                t.smoothPos = event.pos.add(myctx.size2());
                t.velocityPos.x = rvec.x * 0.5;
                t.velocityPos.y = rvec.y * 0.5 - 5;
                this.texts.push(t);
            }
        });
    }
    update(tabbar, title) {
        const bg = this.background;
        const textSize = myctx.height() * 0.03;
        const padding = myctx.height() * 0.03;
        const t = Math.round(tabbar.t);
        bg.pos = new vec2(myctx.width() * -t + padding, title.background.size.y + padding * 2);
        bg.size = new vec2(myctx.width() - padding * 2, myctx.height() - title.background.size.y - tabbar.background.size.y - padding * 4);
        this.text2.pos = new vec2(padding, title.background.size.y + padding * 2).add(bg.size.mul(0.5, 0.25));
        if (t == 0) {
            title.counters[0].s = false;
            this.text2.textSize = textSize;
        }
        else {
            title.counters[0].s = true;
            this.text2.textSize = 0;
        }
    }
    render(dt) {
        const textSize = myctx.height() * 0.03;
        const bg = this.background;
        const t2 = this.text2;
        t2.text = "Coin: " + (game ? game.coin.toFixed() : "Undefined");
        const t1 = this.text1;
        t1.textSize = textSize;
        t1.pos = bg.pos.add(bg.size.mul(0.5));
        if (t1.smoothTextSize > textSize * bg.smoothSize.div(bg.size).length()) {
            t1.smoothTextSize = textSize * bg.smoothSize.div(bg.size).length();
            t1.velocityTextSize = 0;
        }
        bg.render(dt);
        t2.render(dt);
        t1.render(dt);
        for (let i = 0; i < this.texts.length; i++) {
            const t = this.texts[i];
            t.textSize = textSize;
            t.velocityPos.y += dt * 20;
            t.smoothPos = t.smoothPos.add(t.velocityPos.mul(dt * 10));
            t.pos = t.smoothPos.add(t.velocityPos.mul(10));
            t.render(dt);
        }
        this.texts.filter((v) => v.smoothPos.y > myctx.size()[1]);
    }
}
//# sourceMappingURL=Scene.js.map
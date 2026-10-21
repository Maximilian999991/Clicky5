import { getColor } from "./box.js";
import { Game } from "./Game.js";
import { Home } from "./Scene.Home.js";
import { setup } from "./setup.js";
import { TabBar } from "./TabBar.js";
import { Title } from "./Title.js";
function setupGame() {
    const game = new Game();
    game.load();
    setInterval(() => game.save(), 1000);
    document.addEventListener("beforeunload", () => game.save());
    document.addEventListener("visibilitychange", () => game.save());
    window.game = game;
    return game;
}
async function main() {
    await setup();
    const game = setupGame();
    const tabbar = new TabBar();
    const title = new Title(game);
    const sHome = new Home(game);
    while (true) {
        myctx.fillRect([0, 0], myctx.size(), { color: getColor(0.25) });
        sHome.update(tabbar, title);
        sHome.render(1 / 60);
        tabbar.render(1 / 60);
        title.render(1 / 60);
        await myctx.render();
    }
}
main();
//# sourceMappingURL=main.js.map
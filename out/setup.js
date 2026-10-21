import { getColor, SimpleBox, TextBox, TextButton } from "./box.js";
export async function setup() {
    const background = new SimpleBox(getColor(0.5));
    const title = new TextBox();
    const button = new TextButton();
    function render() {
        background.size = new vec2(0, 0);
        const padding = myctx.height() * 0.03;
        title.text = "Warning";
        title.textSize = myctx.height() * 0.03;
        const size = myctx.measureText(title.text, { size: title.textSize });
        background.size.x = Math.max(background.size.x, size[0]);
        background.size.y += size[1];
        button.text = "Continue";
        button.background = getColor(0.75);
        button.textSize = myctx.height() * 0.03;
        button.padding = new vec2(padding * 0.5, padding * 0.5);
        const size1 = myctx.measureText(button.text, { size: button.textSize });
        button.size = new vec2(size1[0] + padding * 2, size1[1] + padding * 2);
        background.size.x = Math.max(background.size.x, size1[0] + padding * 2);
        background.size.y += size1[1] + padding * 3;
        background.size = background.size.add(new vec2(padding, padding).mul(2));
        background.pos = new vec2(myctx.size2()).sub(background.size.mul(0.5));
        title.pos = background.pos.add(new vec2(padding + size[0] * 0.5, padding + size[1] * 0.5));
        button.pos = background.pos.add(new vec2(padding, background.size.y - padding * 2 - button.size.y * 0.5));
    }
    let hasClicked = false;
    button.onPressed = () => {
        hasClicked = true;
    };
    while (!(hasClicked || location.hash.includes("noSetup;"))) {
        myctx.fillRect([0, 0], myctx.size(), { color: getColor(0.25) });
        render();
        background.render(1 / 60);
        title.render(1 / 60);
        button.render(1 / 60);
        await myctx.render();
    }
    button.destroy();
}
//# sourceMappingURL=setup.js.map
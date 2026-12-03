import { getColor, SimpleBox, TextBox, TextButton } from "./box.js";
export async function setup() {
    const background = new SimpleBox(getColor(0.5));
    const title = new TextBox();
    title.text = "Warning";
    title.background = getColor(0.75);
    function updateTitle(pos, padding) {
        title.textSize = myctx.height() * 0.03;
        const size = myctx.measureText(title.text, { size: title.textSize });
        title.pos = background.pos.add([padding * 0.5, pos.y - padding * 0.5]);
        title.size.x = size[0] + padding * 2;
        title.size.y = size[1] + padding;
        title.render(1 / 60);
        pos.x = Math.max(background.size.x, size[0] + padding * 3);
        pos.y += size[1] + padding * 2;
    }
    const text = ["This isn't Finished yet", "No Touch System (Mobile Touchscreen don't work)."];
    let textObjekt = [];
    for (let i = 0; i < text.length; i++) {
        const t = new TextBox();
        t.text = text[i];
        t.background = getColor(0.75);
        textObjekt.push(t);
    }
    function updateText(pos, padding) {
        for (let i = 0; i < textObjekt.length; i++) {
            const t = textObjekt[i];
            t.textSize = myctx.height() * 0.02;
            const size = myctx.measureText(t.text, { size: t.textSize });
            t.pos = background.pos.add([padding * 1.5, pos.y - padding * 0.5]);
            t.size.x = size[0] + padding * 1;
            t.size.y = size[1] + padding * 1;
            t.render(1 / 60);
            pos.x = Math.max(pos.x, size[0] + padding * 3);
            pos.y += size[1] + padding * 0.5;
        }
        pos.y += padding * 1.5;
    }
    const button = new TextButton();
    button.text = "Continue";
    button.background = getColor(0.75);
    function updateButton(pos, padding) {
        button.textSize = myctx.height() * 0.03;
        button.padding = new Vec2(padding * 0.5, padding * 0.5);
        const size = myctx.measureText(button.text, { size: button.textSize });
        button.pos = background.pos.add([pos.x * 0.5 - size[0] + padding * 1.5, pos.y - padding * 0.5]);
        button.size.x = size[0] + padding * 2;
        button.size.y = size[1] + padding * 2;
        button.render(1 / 60);
        pos.x = Math.max(pos.x, size[0] + padding * 3);
        pos.y += size[1] + padding * 2;
    }
    function render() {
        const padding = myctx.height() * 0.03;
        const newSize = new Vec2(padding, padding);
        updateTitle(newSize, padding);
        updateText(newSize, padding);
        updateButton(newSize, padding);
        background.pos = new Vec2(myctx.size2()).sub(background.size.mul(0.5));
        background.size = newSize;
    }
    let hasClicked = false;
    button.onPressed = () => {
        hasClicked = true;
    };
    while (!(hasClicked || location.hash.includes("noSetup;"))) {
        myctx.fillRect([0, 0], myctx.size(), { color: getColor(0.25) });
        background.render(1 / 60);
        render();
        await myctx.render();
    }
    button.destroy();
}
//# sourceMappingURL=setup.js.map
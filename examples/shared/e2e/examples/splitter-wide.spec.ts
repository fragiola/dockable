import { expect, test } from "@playwright/test";
import { openExample, path } from "../helpers";

test("a wide splitter shows its aria-valuenow while resized", async ({
    page,
}) => {
    await openExample(page, "splitter-wide");
    const splitter = path(page, "/s0");
    const box = await splitter.boundingBox();
    expect(box?.width).toBeGreaterThanOrEqual(10);
    await expect(splitter).toHaveAttribute("aria-label", "Resize");

    const before = Number(await splitter.getAttribute("aria-valuenow"));
    await splitter.focus();
    await page.keyboard.press("ArrowRight");
    expect(
        Number(await splitter.getAttribute("aria-valuenow")),
    ).toBeGreaterThan(before);

    // the readout shows the same value the separator announces
    const readout = splitter.getByTestId("splitter-readout");
    await expect(readout).toBeVisible();
    await expect(readout).toHaveText(
        (await splitter.getAttribute("aria-valuetext")) ?? "",
    );
});

test("a drag after the page scrolled moves the splitter by the drag, not by the scroll", async ({
    page,
}) => {
    await openExample(page, "splitter-wide");
    // the embed fills its page: an element past the right edge gives the page somewhere to scroll,
    // and resizes nothing (so nothing is measured again)
    await page.evaluate(() => {
        for (const element of [document.documentElement, document.body]) {
            element.style.overflowX = "auto";
        }
        const spacer = document.body.appendChild(document.createElement("div"));
        spacer.style.cssText =
            "position:absolute;top:0;left:calc(100vw + 300px);width:1px;height:1px";
        window.scrollTo(120, 0);
    });
    expect(await page.evaluate(() => window.scrollX)).toBe(120);

    const splitter = path(page, "/s0");
    const before = await splitter.boundingBox();
    if (!before) throw new Error("no splitter");
    const y = before.y + before.height / 2;
    const x = before.x + before.width / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    // one move: the first one is where a stale root rect shows (a live resize measures again)
    await page.mouse.move(x + 40, y);
    await page.mouse.up();

    await expect
        .poll(async () => (await splitter.boundingBox())?.x ?? 0)
        .toBeGreaterThan(before.x + 36);
    expect((await splitter.boundingBox())?.x).toBeLessThan(before.x + 44);
});

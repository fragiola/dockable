import { describe, expect, it } from "vitest";
import { createModel, type LayoutJson, MAIN_LAYOUT } from "../../src";

// root row: ts0 (tab a) | nested row r1 (ts1 above ts2)
const json: LayoutJson = {
    version: 1,
    defaults: { tab: { poppable: true } },
    root: {
        type: "row",
        id: "root",
        children: [
            {
                type: "tabset",
                id: "ts0",
                children: [{ id: "a", component: "x", label: "x" }],
            },
            {
                type: "row",
                id: "r1",
                children: [
                    {
                        type: "tabset",
                        id: "ts1",
                        children: [{ id: "b", component: "x", label: "x" }],
                    },
                    {
                        type: "tabset",
                        id: "ts2",
                        children: [{ id: "c", component: "x", label: "x" }],
                    },
                ],
            },
        ],
    },
};

function setup() {
    const model = createModel(structuredClone(json));
    const hidden = (id: string) =>
        model.is("node-hidden-by-maximize", { nodeId: id });
    return { model, hidden };
}

describe('model.is("node-hidden-by-maximize")', () => {
    it("hides nothing while no tabset is maximized", () => {
        const { hidden } = setup();
        for (const id of ["root", "ts0", "r1", "ts1", "ts2"]) {
            expect(hidden(id)).toBe(false);
        }
    });

    it("hides the other tabsets and the rows that do not contain the maximized one", () => {
        const { model, hidden } = setup();
        model.run("tabset.maximize", { tabsetId: "ts0", value: true });
        expect(hidden("ts0")).toBe(false);
        expect(hidden("root")).toBe(false); // the root row is on every path
        expect(hidden("r1")).toBe(true); // a sibling row gives up its space
        expect(hidden("ts1")).toBe(true);
        expect(hidden("ts2")).toBe(true);
    });

    it("keeps the rows on the path to a nested maximized tabset", () => {
        const { model, hidden } = setup();
        model.run("tabset.maximize", { tabsetId: "ts2", value: true });
        expect(hidden("root")).toBe(false);
        expect(hidden("r1")).toBe(false);
        expect(hidden("ts2")).toBe(false);
        expect(hidden("ts1")).toBe(true);
        expect(hidden("ts0")).toBe(true);
    });

    it("never hides tabs, and only reads the node's own layout", () => {
        const { model, hidden } = setup();
        model.run("tabset.maximize", { tabsetId: "ts0", value: true });
        expect(hidden("b")).toBe(false); // a tab: its panel follows the engine's visibility
        // a tabset popped out into a window is in another layout: no maximized tabset there
        model.run("tabset.popout", { tabsetId: "ts1" });
        expect(model.get("layout-id-by", { nodeId: "ts1" })).not.toBe(
            MAIN_LAYOUT,
        );
        expect(hidden("ts1")).toBe(false);
    });
});

describe("a layout's only tabset", () => {
    const tab = (id: string) => ({ id, component: "x", label: id });
    // ts1 (a) beside ts2 (b), ts1 maximized
    function two() {
        const model = createModel({
            version: 1,
            defaults: { tab: { poppable: true } },
            root: {
                type: "row",
                children: [
                    { type: "tabset", id: "ts1", children: [tab("a")] },
                    { type: "tabset", id: "ts2", children: [tab("b")] },
                ],
            },
        });
        model.run("tabset.maximize", { tabsetId: "ts1", value: true });
        expect(model.is("tabset-maximized", { tabsetId: "ts1" })).toBe(true);
        return model;
    }
    const restored = (model: ReturnType<typeof two>) => {
        expect(model.get("tabsets").map((tabset) => tabset.id)).toEqual([
            "ts1",
        ]);
        expect(model.get("maximized-tabset")).toBeUndefined();
        expect(model.is("tabset-maximized", { tabsetId: "ts1" })).toBe(false);
        expect(model.get("layout-json").maximized).toBeUndefined();
    };

    it("is refused by tabset.maximize", () => {
        const model = createModel({
            version: 1,
            root: {
                type: "row",
                children: [{ type: "tabset", id: "ts1", children: [tab("a")] }],
            },
        });
        expect(
            model.can("tabset.maximize", { tabsetId: "ts1", value: true }),
        ).toBe(false);
    });

    it("is restored when the other tabset closes", () => {
        const model = two();
        model.run("tabset.close", { tabsetId: "ts2" });
        restored(model);
    });

    it("is restored when the other tabset's last tab closes", () => {
        const model = two();
        model.run("tab.close", { tabId: "b" });
        restored(model);
    });

    it("is restored when the other tabset's last tab moves into it", () => {
        const model = two();
        model.run("tab.move", { tabId: "b", to: "ts1" });
        restored(model);
    });

    it("is restored when the other tabset pops out", () => {
        const model = two();
        model.run("tabset.popout", { tabsetId: "ts2" });
        restored(model);
    });

    it("loads restored from a document that names it maximized", () => {
        const model = createModel({
            version: 1,
            maximized: "ts1",
            root: {
                type: "row",
                children: [{ type: "tabset", id: "ts1", children: [tab("a")] }],
            },
        });
        restored(model);
    });

    it("stays maximized while its layout has another tabset, in a nested row too", () => {
        const { model } = setup();
        model.run("tabset.maximize", { tabsetId: "ts2", value: true });
        model.run("tab.close", { tabId: "a" });
        // ts0 is gone and r1 is hoisted: ts1 and ts2 remain
        expect(model.get("tabsets").map((tabset) => tabset.id)).toEqual([
            "ts1",
            "ts2",
        ]);
        expect(model.is("tabset-maximized", { tabsetId: "ts2" })).toBe(true);
    });
});

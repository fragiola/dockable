import { defineConfig } from "tsdown";
import { removeDtsMapComments } from "../../scripts/dts-map-comment.ts";

export default defineConfig({
    entry: ["src/index.ts"],
    format: "esm",
    platform: "browser",
    dts: true,
    sourcemap: true,
    clean: true,
    // no declaration map is built: the declarations must not point at one
    hooks: { "build:done": removeDtsMapComments },
    // the declarations are built from src only: tsconfig.json also takes in the tests and the
    // configs, which import the repo's scripts/, and their declarations would be written there
    tsconfig: "tsconfig.build.json",
});

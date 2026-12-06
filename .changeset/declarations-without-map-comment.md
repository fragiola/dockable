---
"@fragiola/dockable": patch
"@fragiola/dockable-react": patch
"@fragiola/dockable-vue": patch
---

`dist/index.d.ts` no longer ends with a `//# sourceMappingURL=index.d.ts.map` comment: no
declaration map is shipped, so the comment pointed at a file that is not in the package. Build
only; nothing changes in the types or the code.

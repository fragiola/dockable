---
"@fragiola/dockable-react": patch
"@fragiola/dockable-vue": patch
"@fragiola/dockable-angular": patch
---

One fix in each adapter, so the three behave alike. No API change.

- React: a `ref` object that replaces another on a primitive (as a prop, or on the `render`
  element) now gets the element, and the one it replaces is released. An inline callback ref is
  still attached once, not on every render.
- Vue: `useModelState` selects again when reactive state its selector reads (a prop, a ref)
  changes, not only when the model commits, as the React hook and the Angular function do.
- Angular: `[dockablePopoutTrigger]` keeps its `data-layout-path` in step with its tabset's when a
  tabset before it goes away.
